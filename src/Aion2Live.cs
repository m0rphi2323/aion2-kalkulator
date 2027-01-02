// Aion2-Live: kleines Programm im Infobereich (Tray) für den Aion 2 Charakter-Kalkulator.
// Es liest vier Spieldaten-Dateien der Apps Questlog und Shugo.GG und gibt sie nur auf diesem PC
// (127.0.0.1) und nur an die Kalkulator-Seite weiter. Es schreibt nichts, fasst das Spiel nicht an,
// liest keinen Netzwerkverkehr und baut selbst keine Verbindung ins Internet auf.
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
[assembly: AssemblyVersion("1.0.0.0")]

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
      if (!first) return; // läuft schon
      var server = new TcpListener(IPAddress.Loopback, Port);
      try { server.Start(); } catch (SocketException) { MessageBox.Show(T("Aion2-Live kann nicht starten, der Anschluss 47862 ist belegt.", "Aion2-Live cannot start, port 47862 is in use."), "Aion2-Live"); return; }
      var th = new Thread(() => Serve(server)); th.IsBackground = true; th.Start();
      Application.EnableVisualStyles();
      using (var tray = new NotifyIcon()) {
        var state = new ToolStripMenuItem("") { Enabled = false };
        var auto = new ToolStripMenuItem(T("Mit Windows starten", "Start with Windows")) { Checked = AutoStart() };
        auto.Click += (s, e) => { SetAuto(!auto.Checked); auto.Checked = AutoStart(); };
        var menu = new ContextMenuStrip();
        menu.Items.Add(state); menu.Items.Add(new ToolStripSeparator());
        menu.Items.Add(T("Kalkulator öffnen", "Open calculator"), null, (s, e) => Open());
        menu.Items.Add(auto); menu.Items.Add(new ToolStripSeparator());
        menu.Items.Add(T("Beenden", "Quit"), null, (s, e) => Application.Exit());
        menu.Opening += (s, e) => { state.Text = State(); };
        tray.Icon = MakeIcon(); tray.Text = "Aion2-Live"; tray.ContextMenuStrip = menu; tray.Visible = true;
        tray.DoubleClick += (s, e) => Open(); tray.BalloonTipClicked += (s, e) => Open();
        tray.ShowBalloonTip(6000, "Aion2-Live", T("Läuft jetzt hier unten. Auf der Kalkulator-Seite „Live verbinden“ klicken.", "Running down here. Click “Go live” on the calculator page."), ToolTipIcon.None);
        Application.Run(); tray.Visible = false;
      }
      server.Stop(); GC.KeepAlive(one);
    }
  }
  static void Open() { try { Process.Start(new ProcessStartInfo(Page) { UseShellExecute = true }); } catch { } }
  static string State() {
    bool q = File.Exists(Files[0][1]), s = File.Exists(Files[1][1]) || File.Exists(Files[3][1]);
    string src = q && s ? "Questlog + Shugo.GG" : q ? "Questlog" : s ? "Shugo.GG" : T("keine App gefunden", "no app found");
    bool on = lastAsk > 0 && (DateTime.UtcNow.Ticks - Interlocked.Read(ref lastAsk)) < TimeSpan.TicksPerMinute;
    return src + (on ? T(", Seite verbunden", ", page connected") : T(", Seite nicht verbunden", ", page not connected"));
  }
  static bool AutoStart() { try { using (var k = Registry.CurrentUser.OpenSubKey(RunKey)) return k != null && (k.GetValue(RunName) as string) == "\"" + Application.ExecutablePath + "\""; } catch { return false; } }
  static void SetAuto(bool on) { try { using (var k = Registry.CurrentUser.CreateSubKey(RunKey)) { if (on) k.SetValue(RunName, "\"" + Application.ExecutablePath + "\""); else k.DeleteValue(RunName, false); } } catch { } }
  static Icon MakeIcon() {
    using (var b = new Bitmap(32, 32)) { using (var g = Graphics.FromImage(b)) { g.SmoothingMode = SmoothingMode.AntiAlias;
        using (var f = new SolidBrush(Color.FromArgb(132, 62, 200))) g.FillEllipse(f, 1, 1, 30, 30);
        using (var w = new SolidBrush(Color.FromArgb(255, 226, 150))) g.FillPolygon(w, new[] { new Point(16, 5), new Point(19, 13), new Point(27, 16), new Point(19, 19), new Point(16, 27), new Point(13, 19), new Point(5, 16), new Point(13, 13) }); }
      return Icon.FromHandle(b.GetHicon()); } }

  // ---- Kleiner Dienst nur für diesen PC ----
  static void Serve(TcpListener server) { while (true) { TcpClient c; try { c = server.AcceptTcpClient(); } catch { return; } ThreadPool.QueueUserWorkItem(_ => { using (c) try { Answer(c); } catch { } }); } }
  static void Answer(TcpClient c) {
    c.ReceiveTimeout = c.SendTimeout = 5000; var s = c.GetStream(); var buf = new byte[8192]; int n = 0; string head = "";
    while (n < buf.Length && head.IndexOf("\r\n\r\n") < 0) { int r = s.Read(buf, n, buf.Length - n); if (r <= 0) return; n += r; head = Encoding.ASCII.GetString(buf, 0, n); }
    var lines = head.Split(new[] { "\r\n" }, StringSplitOptions.None); var first = lines[0].Split(' '); string origin = "", host = "";
    foreach (var l in lines) { if (l.StartsWith("Origin:", StringComparison.OrdinalIgnoreCase)) origin = l.Substring(7).Trim(); if (l.StartsWith("Host:", StringComparison.OrdinalIgnoreCase)) host = l.Substring(5).Trim(); }
    bool ok = Array.IndexOf(Origins, origin) >= 0 && (host == "127.0.0.1:" + Port || host == "localhost:" + Port); // nur die Kalkulator-Seite
    string cors = ok ? "Access-Control-Allow-Origin: " + origin + "\r\nVary: Origin\r\nAccess-Control-Allow-Private-Network: true\r\nAccess-Control-Allow-Local-Network: true\r\n" : "";
    if (!ok || first.Length < 2) { Send(s, "403 Forbidden", "", "{}"); return; }
    if (first[0] == "OPTIONS") { Send(s, "204 No Content", cors + "Access-Control-Allow-Methods: GET\r\n", ""); return; }
    if (first[0] != "GET" || !first[1].StartsWith("/live")) { Send(s, "404 Not Found", cors, "{}"); return; }
    Interlocked.Exchange(ref lastAsk, DateTime.UtcNow.Ticks);
    int q = first[1].IndexOf("?m="); Send(s, "200 OK", cors, Data(q < 0 ? "" : first[1].Substring(q + 3)));
  }
  static string Data(string have) {
    var t = new List<long>(); foreach (var f in Files) t.Add(File.Exists(f[1]) ? (long)(File.GetLastWriteTimeUtc(f[1]) - Epoch).TotalMilliseconds : 0);
    string m = string.Join("-", t.ConvertAll(x => x.ToString(CultureInfo.InvariantCulture)).ToArray()), h = "{\"v\":1,\"m\":\"" + m + "\""; if (have == m) return h + "}";
    var o = new StringBuilder(h + ",\"f\":{"); bool any = false;
    for (int i = 0; i < Files.Length; i++) { if (t[i] == 0) continue; string x; try { using (var r = new StreamReader(new FileStream(Files[i][1], FileMode.Open, FileAccess.Read, FileShare.ReadWrite | FileShare.Delete), Encoding.UTF8)) x = r.ReadToEnd().Trim(); } catch { continue; }
      if (x.Length < 2 || x[0] != '{' || x[x.Length - 1] != '}') continue; // gerade halb geschrieben
      o.Append(any ? "," : "").Append("\"").Append(Files[i][0]).Append("\":{\"t\":").Append(t[i].ToString(CultureInfo.InvariantCulture)).Append(",\"d\":").Append(x).Append("}"); any = true; }
    return o.Append("}}").ToString();
  }
  static void Send(Stream s, string code, string extra, string body) {
    var b = Encoding.UTF8.GetBytes(body); var h = Encoding.ASCII.GetBytes("HTTP/1.1 " + code + "\r\n" + extra + "Content-Type: application/json; charset=utf-8\r\nCache-Control: no-store\r\nX-Content-Type-Options: nosniff\r\nContent-Length: " + b.Length + "\r\nConnection: close\r\n\r\n");
    s.Write(h, 0, h.Length); s.Write(b, 0, b.Length); s.Flush();
  }
}
