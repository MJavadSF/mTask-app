package ir.mjavadsf.mtask.timer

import android.app.Activity
import android.os.Bundle
import android.view.Gravity
import android.widget.FrameLayout
import android.widget.LinearLayout
import org.json.JSONArray
import org.json.JSONObject

/** Draws the widgets with made-up data, at the sizes a launcher gives them. */
class Show : Activity() {
  override fun onCreate(b: Bundle?) {
    super.onCreate(b)
    val now = System.currentTimeMillis()
    fun t(id: Long, title: String, project: String?, color: String?, due: String?) =
      JSONObject().put("taskId", id).put("title", title).put("project", project ?: JSONObject.NULL).put("color", color ?: JSONObject.NULL).put("dueDate", due ?: JSONObject.NULL).put("total", 5400000L)
    val f = java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.US)
    val run = t(1, "طراحی صفحه‌ی گزارش ماهانه", "داشبورد مالی", "violet", null).put("sessionStart", now - 3600000).put("totalBefore", 1448000L)
    val today = JSONArray().put(t(1, "طراحی صفحه‌ی گزارش ماهانه", "داشبورد مالی", "violet", null)).put(t(2, "بازبینی کد ماژول پرداخت", "اپ موبایل", "aqua", f.format(now))).put(t(3, "نوشتن مستندات API", null, null, f.format(now - 3 * 86400000L))).put(t(4, "هماهنگی جلسه‌ی بازبینی با تیم محصول و ارسال صورت‌جلسه برای همه", "داخلی", "amber", null)).put(t(5, "پاسخ به ایمیل‌ها", "داخلی", "amber", null))
    val sessions = JSONArray().put(JSONArray().put(now - 3600000).put(JSONObject.NULL)).put(JSONArray().put(now - 12000000).put(now - 5000000))
    fun s(r: JSONObject?, last: JSONObject?, list: JSONArray = today) = JSONObject().put("running", JSONArray().apply { r?.let { put(it) } }).put("resumable", last ?: JSONObject.NULL).put("sessions", sessions).put("goalMinutes", 480).put("today", list).put("todayMore", 1)
    val live = s(run, null); val rest = s(null, t(2, "بازبینی کد ماژول پرداخت", "اپ موبایل", "aqua", null)); val none = s(null, null, JSONArray()).put("todayMore", 0)
    val page = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setBackgroundColor(if (intent.getBooleanExtra("dark", false)) 0xFF11141C.toInt() else 0xFF9DB4C9.toInt()); setPadding(0, 130, 0, 0); gravity = Gravity.CENTER_HORIZONTAL }
    val d = resources.displayMetrics.density
    fun row(vararg w: Triple<Int, Int, android.widget.RemoteViews>) {
      val r = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
      for ((x, y, v) in w) { val box = FrameLayout(this); box.addView(v.apply(applicationContext, box)); r.addView(box, LinearLayout.LayoutParams((x * d).toInt(), (y * d).toInt()).apply { setMargins((6 * d).toInt(), (6 * d).toInt(), (6 * d).toInt(), (6 * d).toInt()) }) }
      page.addView(r)
    }
    val W = WidgetRender; val S = WidgetRender.Shape.entries
    if (intent.getIntExtra("page", 1) == 1) {
      row(Triple(360, 170, W.timer(this, live, S[2]))); row(Triple(360, 170, W.timer(this, rest, S[2])))
      row(Triple(360, 72, W.timer(this, live, S[0]))); row(Triple(360, 72, W.timer(this, none, S[0])))
      row(Triple(174, 170, W.timer(this, live, S[1])), Triple(174, 170, W.timer(this, none, S[1])))
    } else {
      row(Triple(360, 350, W.today(this, live, W.rowsFor(350)))); row(Triple(360, 220, W.today(this, rest, W.rowsFor(220)))); row(Triple(360, 158, W.today(this, none, 1)))
    }
    setContentView(page)
  }
}
