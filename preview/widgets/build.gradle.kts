plugins { id("com.android.application") version "8.13.0"; id("org.jetbrains.kotlin.android") version "2.2.20" }
android {
  namespace = "ir.mjavadsf.mtask.timer"
  compileSdk = 36
  defaultConfig { applicationId = "ir.mjavadsf.mtask"; minSdk = 24; targetSdk = 36; versionCode = 1; versionName = "1" }
  compileOptions { sourceCompatibility = JavaVersion.VERSION_21; targetCompatibility = JavaVersion.VERSION_21 }
  lint { abortOnError = false }
}
kotlin { jvmToolchain(21) }
dependencies { implementation("androidx.core:core-ktx:1.9.0") }
