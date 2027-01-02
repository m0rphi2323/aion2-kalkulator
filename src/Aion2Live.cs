// Aion2-Live: kleines Programm im Infobereich (Tray) für den Aion 2 Charakter-Kalkulator.
// Es liest vier Spieldaten-Dateien der Apps Questlog und Shugo.GG und gibt sie nur auf diesem PC
// (127.0.0.1) und nur an die Kalkulator-Seite weiter. Es schreibt nichts, fasst das Spiel nicht an und
// liest keinen Netzwerkverkehr. Aus dem Internet lädt es nur die Kalkulator-Seite selbst und zeigt sie unter
// http://127.0.0.1:47862/ an, damit weder Browser-Erlaubnis noch Werbeblocker dazwischenfunken.
// Bauen: mcs -target:winexe -win32icon:aion2live.ico -r:System.Windows.Forms,System.Drawing Aion2Live.cs
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Globalization;
using System.IO;
using System.Net;
using System.Net.Sockets;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Windows.Forms;
using Microsoft.Win32;

[assembly: AssemblyTitle("Aion2-Live")]
[assembly: AssemblyProduct("Aion 2 Charakter-Kalkulator")]
[assembly: AssemblyVersion("1.4.0.0")]

static class Aion2Live {
  const int Port = 47862;
  const string Page = "https://m0rphi2323.github.io/aion2-kalkulator/", RunKey = @"Software\Microsoft\Windows\CurrentVersion\Run", RunName = "Aion2-Live";
  static readonly string[] Origins = { "https://m0rphi2323.github.io", "https://aion2-kalkulator.vercel.app" };
  static readonly string Roaming = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
  static readonly string[][] Files = { // Name für die Seite, Pfad
    new[] { "characters.json", Path.Combine(Roaming, "Questlog", "aion-2", "characters.json") },
    new[] { "own-power.json", Path.Combine(Roaming, "gg.shugo.companion", "own-power.json") },
    new[] { "pets.json", Path.Combine(Roaming, "gg.shugo.companion", "pets.json") },
    new[] { "routine.json", Path.Combine(Roaming, "gg.shugo.companion", "routine.json") } };
  static readonly DateTime Epoch = new DateTime(1970, 1, 1, 0, 0, 0, DateTimeKind.Utc);
  static long lastAsk;
  static bool De { get { return CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "de"; } }
  static string T(string de, string en) { return De ? de : en; }

  [STAThread] static void Main() {
    bool first; using (var one = new Mutex(true, "Aion2-Live-Kalkulator", out first)) {
      if (!first) { // eine ältere Fassung läuft noch: ablösen
        int me = Process.GetCurrentProcess().Id;
        foreach (var p in Process.GetProcesses()) try { if (p.Id != me && p.ProcessName.StartsWith("Aion2-Live", StringComparison.OrdinalIgnoreCase)) { p.Kill(); p.WaitForExit(3000); } } catch { }
        bool mine = false; try { mine = one.WaitOne(3000); } catch (AbandonedMutexException) { mine = true; }
        if (!mine) { MessageBox.Show(T("Aion2-Live läuft schon. Bitte unten rechts neben der Uhr per Rechtsklick beenden und noch einmal starten.", "Aion2-Live is already running. Please right-click its icon next to the clock, quit it and start again."), "Aion2-Live"); return; }
      }
      var server = new TcpListener(IPAddress.Loopback, Port);
      try { server.Start(); } catch (SocketException) { MessageBox.Show(T("Aion2-Live kann nicht starten, der Anschluss 47862 ist belegt.", "Aion2-Live cannot start, port 47862 is in use."), "Aion2-Live"); return; }
      var th = new Thread(() => Serve(server)); th.IsBackground = true; th.Start();
      Application.EnableVisualStyles();
      using (var tray = new NotifyIcon()) using (var win = new Win()) {
        Icon off = MakeIcon(false), on = MakeIcon(true); bool was = false;
        var state = new ToolStripMenuItem("") { Enabled = false };
        var auto = new ToolStripMenuItem(T("Mit Windows starten", "Start with Windows")) { Checked = AutoStart() };
        auto.Click += (s, e) => { SetAuto(!auto.Checked); auto.Checked = AutoStart(); };
        var menu = new ContextMenuStrip();
        menu.Items.Add(state); menu.Items.Add(new ToolStripSeparator());
        menu.Items.Add(T("Fenster zeigen", "Show window"), null, (s, e) => win.Pop());
        menu.Items.Add(T("Kalkulator öffnen und verbinden", "Open calculator and connect"), null, (s, e) => Open());
        menu.Items.Add(auto); menu.Items.Add(new ToolStripSeparator());
        menu.Items.Add(T("Beenden", "Quit"), null, (s, e) => Application.Exit());
        menu.Opening += (s, e) => { state.Text = Source() + (Connected ? T(", verbunden", ", connected") : T(", nicht verbunden", ", not connected")); };
        tray.Icon = off; tray.Text = T("Aion2-Live: nicht verbunden", "Aion2-Live: not connected"); tray.ContextMenuStrip = menu; tray.Visible = true;
        tray.DoubleClick += (s, e) => win.Pop();
        win.ToTray += () => tray.ShowBalloonTip(4000, "Aion2-Live", T("Läuft hier unten weiter.", "Still running down here."), ToolTipIcon.None);
        var tick = new System.Windows.Forms.Timer { Interval = 700 };
        tick.Tick += (s, e) => {
          bool c = Connected; win.Show(c);
          if (c != was) { was = c; tray.Icon = c ? on : off; tray.Text = c ? T("Aion2-Live: verbunden", "Aion2-Live: connected") : T("Aion2-Live: nicht verbunden", "Aion2-Live: not connected");
            tray.ShowBalloonTip(5000, "Aion2-Live", c ? T("Verbunden! Dein Charakter aktualisiert sich jetzt von selbst.", "Connected! Your character now updates by itself.") : T("Seite nicht mehr verbunden.", "Page no longer connected."), ToolTipIcon.None); }
          long b = Interlocked.Read(ref byeAt); // Seite wurde geschlossen und hat sich 15 Sekunden nicht mehr gemeldet
          if (b > 0 && Interlocked.Read(ref lastAsk) < b && DateTime.UtcNow.Ticks - b > 15 * TimeSpan.TicksPerSecond) { if (AutoStart()) Interlocked.Exchange(ref byeAt, 0); else Application.Exit(); }
        };
        tick.Start(); win.Show(false); bool quiet = Array.IndexOf(Environment.GetCommandLineArgs(), "/tray") >= 0; if (!quiet) win.Pop();
        Application.Run(); tray.Visible = false;
      }
      server.Stop(); GC.KeepAlive(one);
    }
  }
  static long byeAt;
  static bool Connected { get { long l = Interlocked.Read(ref lastAsk); return l > 0 && l > Interlocked.Read(ref byeAt) && DateTime.UtcNow.Ticks - l < 75 * TimeSpan.TicksPerSecond; } }
  static void Open() { try { Process.Start(new ProcessStartInfo("http://127.0.0.1:" + Port + "/") { UseShellExecute = true }); } catch { } }
  static bool HasQuest { get { return File.Exists(Files[0][1]); } }
  static bool HasShugo { get { return File.Exists(Files[1][1]) || File.Exists(Files[3][1]); } }
  static string Source() { return HasQuest && HasShugo ? "Questlog + Shugo.GG" : HasQuest ? "Questlog" : HasShugo ? "Shugo.GG" : T("keine App gefunden", "no app found"); }

  // Kleines Fenster: was ist da, bin ich verbunden? Schließen legt es in den Infobereich
  sealed class Win : Form {
    readonly Label quest = new Label(), shugo = new Label(), lamp = new Label(), hint = new Label(), dia = new Label(); readonly Button go = new Button();
    public event Action ToTray;
    static readonly Color Bg = Color.FromArgb(30, 22, 42), Ink = Color.FromArgb(244, 238, 250), Mut = Color.FromArgb(176, 160, 196), Ok = Color.FromArgb(99, 220, 192), No = Color.FromArgb(255, 138, 166);
    public Win() {
      Text = "Aion2-Live"; AutoScaleDimensions = new SizeF(96, 96); AutoScaleMode = AutoScaleMode.Dpi; ClientSize = new Size(400, 308); FormBorderStyle = FormBorderStyle.FixedSingle; MaximizeBox = false; StartPosition = FormStartPosition.CenterScreen; BackColor = Bg; ForeColor = Ink; Font = new Font("Segoe UI", 10f); Icon = MakeIcon(false);
      Put(lamp, 24, 20, 352, 34, 15f, FontStyle.Bold); Put(hint, 24, 56, 352, 46, 9.5f, FontStyle.Regular); hint.ForeColor = Mut;
      Put(quest, 24, 110, 352, 24, 10f, FontStyle.Regular); Put(shugo, 24, 136, 352, 24, 10f, FontStyle.Regular);
      go.SetBounds(24, 176, 352, 50); go.FlatStyle = FlatStyle.Flat; go.FlatAppearance.BorderSize = 0; go.BackColor = Color.FromArgb(132, 62, 200); go.ForeColor = Color.White; go.Font = new Font("Segoe UI", 12f, FontStyle.Bold); go.Cursor = Cursors.Hand; go.Click += (s, e) => Open(); Controls.Add(go);
      Put(dia, 24, 284, 352, 18, 7.5f, FontStyle.Regular); dia.ForeColor = Color.FromArgb(120, 106, 140);
      var foot = new Label(); Put(foot, 24, 238, 352, 44, 8.5f, FontStyle.Regular); foot.ForeColor = Mut; foot.Text = T("Fenster zu: läuft unten rechts neben der Uhr weiter. Seite zu: Programm geht von selbst aus.", "Close the window: keeps running next to the clock. Close the page: the program quits by itself.");
    }
    void Put(Label l, int x, int y, int w, int h, float size, FontStyle st) { l.SetBounds(x, y, w, h); l.Font = new Font("Segoe UI", size, st); l.BackColor = Color.Transparent; Controls.Add(l); }
    static void Set(Label l, string t, Color c) { if (l.Text != t) l.Text = t; if (l.ForeColor != c) l.ForeColor = c; }
    public void Show(bool c) { string d = "1.4  ·  " + T("Anfragen: ", "Requests: ") + asked + (refused != "" ? T(", abgewiesen: ", ", refused: ") + refused : ""); if (dia.Text != d) dia.Text = d;
      bool any = HasQuest || HasShugo;
      Set(lamp, "● " + (c ? T("Verbunden", "Connected") : T("Nicht verbunden", "Not connected")), c ? Ok : No);
      string h = c ? T("Dein Charakter aktualisiert sich jetzt von selbst, solange die Seite offen ist.", "Your character now updates by itself while the page is open.") : any ? T("Klick auf den Knopf. Der Kalkulator öffnet sich und verbindet sich von selbst.", "Click the button. The calculator opens and connects by itself.") : T("Starte zuerst Questlog oder Shugo.GG und geh einmal ins Spiel.", "First start Questlog or Shugo.GG and enter the game once."); if (hint.Text != h) hint.Text = h;
      Set(quest, (HasQuest ? "✓  " : "–  ") + "Questlog " + (HasQuest ? T("gefunden", "found") : T("nicht gefunden", "not found")), HasQuest ? Ok : Mut); Set(shugo, (HasShugo ? "✓  " : "–  ") + "Shugo.GG " + (HasShugo ? T("gefunden", "found") : T("nicht gefunden", "not found")), HasShugo ? Ok : Mut);
      string g = c ? T("Kalkulator öffnen", "Open calculator") : T("Jetzt verbinden", "Connect now"); if (go.Text != g) go.Text = g;
    }
    public void Pop() { base.Show(); WindowState = FormWindowState.Normal; Activate(); }
    protected override void OnFormClosing(FormClosingEventArgs e) { if (e.CloseReason == CloseReason.UserClosing) { e.Cancel = true; Hide(); if (ToTray != null) ToTray(); } base.OnFormClosing(e); }
    protected override void OnResize(EventArgs e) { base.OnResize(e); if (WindowState == FormWindowState.Minimized) { Hide(); if (ToTray != null) ToTray(); } }
  }
  static bool AutoStart() { try { using (var k = Registry.CurrentUser.OpenSubKey(RunKey)) return k != null && (k.GetValue(RunName) as string) == "\"" + Application.ExecutablePath + "\" /tray"; } catch { return false; } }
  static void SetAuto(bool on) { try { using (var k = Registry.CurrentUser.CreateSubKey(RunKey)) { if (on) k.SetValue(RunName, "\"" + Application.ExecutablePath + "\" /tray"); else k.DeleteValue(RunName, false); } } catch { } }
  static Icon MakeIcon(bool on) {
    using (var b = new Bitmap(32, 32)) { using (var g = Graphics.FromImage(b)) { g.SmoothingMode = SmoothingMode.AntiAlias;
        using (var f = new SolidBrush(Color.FromArgb(132, 62, 200))) g.FillEllipse(f, 1, 1, 30, 30);
        using (var w = new SolidBrush(Color.FromArgb(255, 226, 150))) g.FillPolygon(w, new[] { new Point(16, 5), new Point(19, 13), new Point(27, 16), new Point(19, 19), new Point(16, 27), new Point(13, 19), new Point(5, 16), new Point(13, 13) });
        if (on) using (var d = new SolidBrush(Color.FromArgb(70, 225, 150))) using (var p = new Pen(Color.FromArgb(20, 14, 30), 2)) { g.FillEllipse(d, 18, 18, 13, 13); g.DrawEllipse(p, 18, 18, 13, 13); } }
      return Icon.FromHandle(b.GetHicon()); } }

  // ---- Kleiner Dienst nur für diesen PC ----
  static void Serve(TcpListener server) { while (true) { TcpClient c; try { c = server.AcceptTcpClient(); } catch { return; } ThreadPool.QueueUserWorkItem(_ => { using (c) try { Answer(c); } catch { } }); } }
  static void Answer(TcpClient c) {
    c.ReceiveTimeout = c.SendTimeout = 5000; var s = c.GetStream(); var buf = new byte[8192]; int n = 0; string head = "";
    while (n < buf.Length && head.IndexOf("\r\n\r\n") < 0) { int r = s.Read(buf, n, buf.Length - n); if (r <= 0) return; n += r; head = Encoding.ASCII.GetString(buf, 0, n); }
    var lines = head.Split(new[] { "\r\n" }, StringSplitOptions.None); var first = lines[0].Split(new[] { ' ' }); string origin = "", host = "";
    string site = ""; foreach (var l in lines) { if (l.StartsWith("Origin:", StringComparison.OrdinalIgnoreCase)) origin = l.Substring(7).Trim(); if (l.StartsWith("Host:", StringComparison.OrdinalIgnoreCase)) host = l.Substring(5).Trim(); if (l.StartsWith("Sec-Fetch-Site:", StringComparison.OrdinalIgnoreCase)) site = l.Substring(15).Trim(); }
    Interlocked.Increment(ref asked); if (first.Length < 2) return;
    bool here = host == "127.0.0.1:" + Port || host == "localhost:" + Port, own = here && (origin == "" ? site == "same-origin" : origin == "http://" + host); // die Seite, die dieses Programm selbst anzeigt
    string path = first[1].Split(new[] { '?' })[0];
    if (here && first[0] == "GET" && (path == "/" || path == "/index.html" || path == "/version.txt")) { string h = path == "/version.txt" ? Load("version.txt", false) : Load("index.html", true); Send(s, h == null ? "502 Bad Gateway" : "200 OK", "", h ?? NoPage(), path == "/version.txt" ? "text/plain" : "text/html"); return; }
    if (here && path == "/favicon.ico") { Send(s, "204 No Content", "", ""); return; }
    bool ok = own || here && Array.IndexOf(Origins, origin) >= 0; // nur die Kalkulator-Seite
    string cors = ok && !own ? "Access-Control-Allow-Origin: " + origin + "\r\nVary: Origin\r\nAccess-Control-Allow-Private-Network: true\r\nAccess-Control-Allow-Local-Network: true\r\n" : "";
    if (!ok) { refused = origin == "" ? "?" : origin; Send(s, "403 Forbidden", "", "{}"); return; }
    if (first[0] == "OPTIONS") { Send(s, "204 No Content", cors + "Access-Control-Allow-Methods: GET\r\n", ""); return; }
    if (first[0] == "GET" && first[1] == "/bye") { Interlocked.Exchange(ref byeAt, DateTime.UtcNow.Ticks); Send(s, "200 OK", cors, "{}"); return; } // Seite wird geschlossen
    if (first[0] != "GET" || !first[1].StartsWith("/live")) { Send(s, "404 Not Found", cors, "{}"); return; }
    Interlocked.Exchange(ref lastAsk, DateTime.UtcNow.Ticks);
    int q = first[1].IndexOf("?m="); Send(s, "200 OK", cors, Data(q < 0 ? "" : first[1].Substring(q + 3)));
  }
  static int asked; static string refused = "", page; static DateTime pageAt;
  static string Load(string name, bool keep) { // die Kalkulator-Seite von GitHub, die letzte geladene bleibt als Reserve
    if (keep && page != null && DateTime.UtcNow - pageAt < TimeSpan.FromSeconds(20)) return page;
    try { ServicePointManager.SecurityProtocol |= (SecurityProtocolType)3072; using (var w = new WebClient()) { w.Encoding = Encoding.UTF8; w.Headers["Cache-Control"] = "no-cache"; string t = w.DownloadString(Page + name + "?t=" + DateTime.UtcNow.Ticks / TimeSpan.TicksPerMinute); if (keep) { page = t; pageAt = DateTime.UtcNow; } return t; } } catch { return keep ? page : null; }
  }
  static string NoPage() { return "<!doctype html><meta charset=utf-8><body style='font:18px Segoe UI;background:#1e162a;color:#f4eefa;padding:60px'>" + T("Der Kalkulator konnte nicht geladen werden. Ist das Internet da? Dann die Seite neu laden.", "The calculator could not be loaded. Are you online? Then reload the page."); }
  static string Data(string have) {
    var t = new List<long>(); foreach (var f in Files) t.Add(File.Exists(f[1]) ? (long)(File.GetLastWriteTimeUtc(f[1]) - Epoch).TotalMilliseconds : 0);
    string m = string.Join("-", t.ConvertAll(x => x.ToString(CultureInfo.InvariantCulture)).ToArray()), h = "{\"v\":1,\"m\":\"" + m + "\""; if (have == m) return h + "}";
    var o = new StringBuilder(h + ",\"f\":{"); bool any = false;
    for (int i = 0; i < Files.Length; i++) { if (t[i] == 0) continue; string x; try { using (var r = new StreamReader(new FileStream(Files[i][1], FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete), Encoding.UTF8)) x = r.ReadToEnd().Trim(); } catch { continue; }
      if (x.Length < 2 || x[0] != '{' || x[x.Length - 1] != '}') continue; // gerade halb geschrieben
      o.Append(any ? "," : "").Append("\"").Append(Files[i][0]).Append("\":{\"t\":").Append(t[i].ToString(CultureInfo.InvariantCulture)).Append(",\"d\":").Append(x).Append("}"); any = true; }
    return o.Append("}}").ToString();
  }
  static void Send(Stream s, string code, string extra, string body, string type = "application/json") {
    var b = Encoding.UTF8.GetBytes(body); var h = Encoding.ASCII.GetBytes("HTTP/1.1 " + code + "\r\n" + extra + "Content-Type: " + type + "; charset=utf-8\r\nCache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\nContent-Length: " + b.Length + "\r\nConnection: close\r\n\r\n");
    s.Write(h, 0, h.Length); s.Write(b, 0, b.Length); s.Flush();
  }
}
