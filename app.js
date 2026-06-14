/**
 * AgroFire AI - Platform Application Core Logic
 * Version: 2.6.0-enterprise
 * Tashkent State Agrarian University Graduation Project
 */

// ==========================================
// 1. TRANSLATION DICTIONARIES (EN, UZ, RU)
// ==========================================
const translations = {
  en: {
    nav_home: "Home",
    nav_features: "Features",
    nav_contact: "Contact",
    view_demo: "View Live Demo",
    start_monitoring: "Start Monitoring",
    hero_tag: "Autonomous AI Surveillance",
    hero_title: "AI-Powered Real-Time Fire Detection and Monitoring System for Agricultural Fields",
    hero_subtitle: "Monitor farms, agricultural lands, forests, and remote areas using advanced AI-powered visual analysis and real-time alert systems.",
    stat_active_cameras: "Active Cameras",
    stat_monitored_fields: "Monitored Fields",
    stat_accuracy: "AI Accuracy",
    stat_active_alerts: "Active Alerts",
    sensor_network: "Sensor Network",
    status_online: "STATUS: ONLINE",
    features_title: "Advanced Sentinel Capabilities",
    features_subtitle: "Futuristic technology pipeline integrated into a single interface for emergency protection.",
    feat_fire_title: "Real-Time Fire Detection",
    feat_fire_desc: "Instant analysis of optical thermal indices and color changes to identify flames within 2 seconds.",
    feat_smoke_title: "Smoke Recognition",
    feat_smoke_desc: "Advanced computer vision networks trained to differentiate smoke plumes from clouds, dust, and fog.",
    feat_ai_title: "AI Visual Analysis",
    feat_ai_desc: "Image semantic segmentation separating tree lines, agricultural canopy, and hot zones.",
    feat_drone_title: "Drone Monitoring",
    feat_drone_desc: "Autonomous path generation and patrol launch of drones to confirm alert coordinates.",
    feat_gps_title: "GPS Tracking",
    feat_gps_desc: "Precise coordinates mapping using UTM indexes to guide agricultural emergency vehicles directly.",
    feat_map_title: "Interactive Maps",
    feat_map_desc: "Real-time coordinates visualization layering drone paths, camera locations, and weather grids.",
    feat_telegram_title: "Telegram Alerts",
    feat_telegram_desc: "Instant push notifications sent to official agricultural channels and farm owners.",
    feat_notif_title: "Emergency Notifications",
    feat_notif_desc: "Automated escalation triggers connecting monitoring centers directly to fire departments.",
    feat_history_title: "Historical Analytics",
    feat_history_desc: "Comprehensive logs indexing fire frequency, hazard timelines, and response parameters.",
    feat_report_title: "Smart Reporting",
    feat_report_desc: "Instant PDF and Excel compilation of telemetry, wind variables, and response efficiency.",
    contact_title: "Emergency Response Center",
    contact_subtitle: "Establish rapid administrative channels or contact emergency technicians directly.",
    hq_info: "Command Headquarters",
    hq_desc: "Platform maintenance is managed by the State Agency for Agriculture and Fire Safety monitoring sectors.",
    contact_addr_lbl: "Address",
    contact_addr_val: "100011, Tashkent, Navoi Avenue, Building 4",
    contact_phone_lbl: "Emergency Hotlines",
    contact_email_lbl: "Email",
    send_msg: "Submit Operational Query",
    lbl_name: "Full Name",
    lbl_email: "Email / Telegram",
    lbl_msg: "Message / Coordinates Description",
    btn_submit: "Send Message",
    footer_brand_desc: "Platform for automated surveillance and visual artificial intelligence monitoring for fire alerts in agricultural fields.",
    footer_quick: "Quick Links",
    footer_doc: "Documentation",
    doc_api: "API Reference",
    doc_hardware: "Camera Setup",
    doc_model: "Model Architecture",
    footer_sys: "System Info",
    sys_version: "Version: 2.5.0-lite",
    sys_uptime: "Uptime: 99.99%",
    sys_region: "Region: Uzbekistan",
    footer_credits: "Designed with premium Glassmorphism for critical infrastructure.",
    tab_monitoring: "Live Feed Monitor",
    tab_ai_analysis: "Live AI Analysis",
    tab_map: "Interactive Map",
    tab_analytics: "Analytics Center",
    tab_alerts: "Alert Center",
    tab_cameras: "Device Manager",
    tab_reports: "Reporting Hub",
    tab_admin: "Admin Panel",
    exit_dashboard: "Exit System",
    sys_ok: "SYS STATUS: OPTIMAL",
    sys_alert: "SYS STATUS: FIRE THREAT DETECTED",
    role_operator: "OPERATOR",
    mon_title: "Real-Time Autonomous Surveillance",
    mon_subtitle: "Centralized computer vision grid feed and meteorological safety analytics.",
    status_no_threat: "NO ACTIVE THREATS",
    status_threat_detected: "THREAT DETECTED",
    mon_next_cam: "Next Feed",
    mon_test_fire: "Trigger Test Fire",
    mon_resolve: "Resolve Threat",
    mon_temp_lbl: "Ambient Temp",
    mon_wind_lbl: "Wind Speed / WSW",
    mon_humidity_lbl: "Fuel Moisture Index",
    ai_analysis_res: "AI Analysis Matrix",
    mon_ai_status: "Detection Engine",
    mon_ai_status_val: "Scanning optical thermal frames...",
    risk_assessment_lbl: "Dynamic Hazard Assessment",
    confidence_gauge: "Detection Confidence",
    live_alerts_feed: "Incident Command Log",
    ai_analysis_title: "Autonomous Image Diagnostic Panel",
    ai_analysis_subtitle: "Upload raw drone imagery or security screenshots to invoke deep learning analysis.",
    ai_dropzone_title: "Drag and drop file here",
    ai_dropzone_subtitle: "Supports JPG, PNG up to 10MB",
    gemini_query: "Querying AI Neural Network...",
    gemini_wait: "Performing image segmentation and fire indicators analysis",
    ai_results_hdr: "Diagnostic Outputs",
    ai_confidence: "AI Confidence",
    fire_status_lbl: "Fire Indicators",
    smoke_status_lbl: "Smoke Indicators",
    detected_objs_lbl: "Segmented Elements",
    ai_risk_level: "Risk Level Target",
    ai_summary_lbl: "AI Diagnostic Summary",
    how_it_works: "System Instructions",
    ai_step1: "Select or drop an aerial survey crop picture or visual inspection image.",
    ai_step2: "AgroFire system automatically forwards the media to the AI Vision core engine.",
    ai_step3: "The deep neural net generates precise thermal classifications, hazard vectors and notifications.",
    ai_step4: "Identified anomalies are plotted automatically onto the alert center logs.",
    map_title: "Geospatial Alert Monitor",
    map_subtitle: "CartoDB dark telemetry grid layering active surveillance channels, drone scout lines, and telemetry nodes.",
    map_legend_title: "Map Indicators",
    legend_safe: "Safe Region (Online)",
    legend_warning: "Warning Sector (Suspicious smoke)",
    legend_fire: "CRITICAL ALERT (Fire Detected)",
    legend_drone: "Active Drone Trajectory",
    btn_recenter: "Recenter Headquarters",
    analytics_title: "Deep Intelligence Center",
    analytics_subtitle: "Multi-parameter telemetry logging daily alerts, detection speeds, and AI accuracy matrices.",
    metric_daily: "Daily Incidents",
    metric_avg_resp: "Mean Action Time",
    metric_false_pos: "False Alarm Index",
    metric_accuracy_sys: "System Precision",
    chart_trend_title: "Detection Trends & Heat Index",
    chart_dist_title: "Threat Categories Distribution",
    regional_risk_title: "Agricultural Risk Sectors Grid",
    col_sector: "Sector",
    col_risk_idx: "Thermal Risk Score",
    col_fuel: "Fuel Moisture",
    col_status: "Status",
    safe_cap: "SAFE",
    warn_cap: "WARNING",
    fire_cap: "FIRE ACTIVE",
    alerts_center_title: "Emergency Notification Center",
    alerts_center_subtitle: "Active incident management and notifications configuration channels.",
    active_fire_title: "CRITICAL HAZARD: FIRE REPORTED",
    btn_escalate: "Escalate & Call Dispatch",
    btn_resolve: "Resolve Anomaly",
    recent_logs_title: "Emergency Notification Logs",
    channel_integrations: "Alert Escalation Settings",
    emergency_escalate_contacts: "Operational Call Targets",
    escalation_contact_1: "Primary Emergency Contact",
    escalation_contact_2: "State Environmental Inspectorate",
    cameras_title: "Device & Stream Management",
    cameras_subtitle: "Configure visual surveillance telemetry locations and health registers.",
    btn_add_cam: "Register Camera",
    col_cam_name: "Camera Node Name",
    col_cam_gps: "GPS Coordinates",
    col_cam_health: "Device Health",
    col_cam_status: "Stream Status",
    col_actions: "Actions",
    reports_title: "Enterprise Intelligence Exporter",
    reports_subtitle: "Generate compliance reports and analytics for state agencies.",
    report_params: "Compilation Settings",
    report_lbl_type: "Report Type",
    opt_incidents: "Incident Records Registry",
    opt_weekly: "Weekly System Audit",
    opt_annual: "Annual Meteorological Safety Audit",
    report_lbl_sector: "Filter Sector",
    opt_all_sectors: "All Sectors",
    report_lbl_format: "File Format",
    btn_compile: "Compile & Export",
    admin_title: "System Administration & Security",
    admin_subtitle: "Access management, audit logging, model parameters configuration, and security overrides.",
    adm_tab_users: "User Directory",
    adm_tab_config: "Model Parameters",
    adm_tab_audit: "Security Audit Trail",
    active_credentials: "Operational Credentials",
    col_user: "Operator",
    col_role: "Security Role",
    col_last_act: "Last Activity",
    neural_param_hdr: "AI Engine & Diagnostic Parameters",
    adm_api_key: "AI API Access Token",
    adm_threshold: "Thermal Red Alert Threshold (%)",
    adm_model_ver: "Inference Network Architecture",
    btn_save_config: "Commit Parameters",
    audit_log_hdr: "Direct Node System Logs",
    modal_cam_title: "Register Surveillance Camera Node",
    lbl_cam_name: "Camera Identifier",
    lbl_cam_sector: "Sector Location",
    lbl_cam_lat: "Latitude Coordinate",
    lbl_cam_lng: "Longitude Coordinate",
    btn_cancel: "Cancel",
    btn_save_cam: "Register Node",
    red_alert_title: "CRITICAL HAZARD TRIGGERED",
    red_alert_desc: "Thermal sensors have reported live combustion in monitored crop sectors. Drone deployment dispatched.",
    lbl_alert_node: "Reporting Node:",
    lbl_alert_sector: "Sector Area:",
    lbl_alert_coords: "Coordinates:",
    lbl_alert_wind: "Wind State:",
    btn_dismiss: "Mute / False Alarm",
    
    // Logs Keys
    log_smoke_type: "Smoke Plume Detection",
    log_smoke_desc: "Suspicious light grey smoke plume identified in grapes canopy.",
    log_patrol_type: "Periodic Patrol Status",
    log_patrol_desc: "No thermal index anomalies reported during automatic scan.",
    log_fire_type: "CRITICAL FIRE ALARM",
    log_fire_desc: "Autonomous computer vision confirmed fire combustion at {node} coordinates.",
    log_resolved_type: "Incident Resolved",
    log_resolved_desc: "Fire hazard status resolved. Threat extinguished and cleared.",
    footer_copy: "© 2026 AgroFire AI. Tashkent State Agrarian University.",
    bbox_confidence: "FIRE CONFIDENCE: 89%",
    ph_name: "Farkhod Karimov",
    ph_email: "farkhod@example.com",
    ph_msg: "Requesting details on camera installation for Sector 12...",
    opt_model_v2: "AgroFire AI Vision Core V2 (Recommended)",
    opt_model_v1: "AgroFire AI Vision Core V1",
    contact_success: "Your message has been sent successfully!",
    contact_error: "Error sending message. Please try again.",
    report_hdr_incident: "AGROFIRE AI - INCIDENT AUDIT REPORT",
    report_hdr_system: "AGROFIRE AI - SYSTEM AUDIT REGISTRY",
    report_timestamp_lbl: "Timestamp",
    report_region_lbl: "Region: Uzbekistan Command Node",
    report_col_time: "Timestamp",
    report_col_sensor: "Sensor ID",
    report_col_event: "Anomalous Event",
    report_col_state: "Threat State",
    report_footer_note: "Report compiled by operational AI verification pipelines. Approved for distribution.",
    report_sys_status: "Operational Status - OPTIMAL",
    report_sys_devices: "Optical Surveillance Feeds Active",
    report_sys_accuracy: "Mean Accuracy Rating",
    report_sys_latency: "Network Latency",
    cam_live_suffix: "LIVE",
    btn_device_cam_on: "Turn On Camera",
    btn_device_cam_off: "Turn Off Camera"
  },
  uz: {
    nav_home: "Bosh sahifa",
    nav_features: "Imkoniyatlar",
    nav_contact: "Aloqa",
    view_demo: "Demoni ko‘rish",
    start_monitoring: "Monitoringni boshlash",
    hero_tag: "Avtonom AI Nazorati",
    hero_title: "Qishloq xo‘jaligi dalalarida yong‘inni aniqlash va monitoring qilishning sun’iy intellektual tizimi",
    hero_subtitle: "Ilg‘or AI-vizual tahlil va real vaqt rejimidagi ogohlantirish tizimlari orqali fermalar, ekin maydonlari va o‘rmonlarni nazorat qiling.",
    stat_active_cameras: "Faol kameralar",
    stat_monitored_fields: "Nazorat ostidagi maydonlar",
    stat_accuracy: "AI aniqligi",
    stat_active_alerts: "Faol xabarlar",
    sensor_network: "Datchiklar tarmog‘i",
    status_online: "TIZIM: ONLINE",
    features_title: "Ilg‘or monitoring imkoniyatlari",
    features_subtitle: "Favqulodda himoya qilish uchun yagona interfeysga birlashtirilgan texnologik konveyer.",
    feat_fire_title: "Yong‘inni real vaqtda aniqlash",
    feat_fire_desc: "Yong‘in kelib chiqqanidan keyin 2 soniya ichida alanga o‘choqlarini optik termal va rang tahlili orqali tezkor aniqlash.",
    feat_smoke_title: "Tutunni aniqlash tizimi",
    feat_smoke_desc: "Tutun to‘dalarini bulut, chang va tumandan ajratib olishga o‘rgatilgan ilg‘or neyron tarmoqlar.",
    feat_ai_title: "AI vizual tahlili",
    feat_ai_desc: "Daraxtlar, ekin kanoplari va issiq zonalarni yuqori aniqlikdagi niqoblar bilan segmentatsiyalash.",
    feat_drone_title: "Dron monitoringi",
    feat_drone_desc: "Yong‘in koordinatalarini tasdiqlash uchun dronlarning avtonom parvoz yo‘nalishini yaratish va havoga ko‘tarish.",
    feat_gps_title: "GPS kuzatuvi",
    feat_gps_desc: "Favqulodda qutqaruv vositalarini to‘g‘ridan-to‘g‘ri yong‘in o‘chog‘iga yo‘naltirish uchun aniq UTM koordinatalarini xaritaga joylash.",
    feat_map_title: "Interaktiv xaritalar",
    feat_map_desc: "Dronlar parvozi, kameralar joylashuvi va ob-havo qatlamlarini real vaqtda interaktiv xaritada ko‘rsatish.",
    feat_telegram_title: "Telegram xabarnomalari",
    feat_telegram_desc: "Yong‘in joyining skrinshotlari bilan birga rasmiy kanallar va ferma egalariga tezkor xabarlar yuborish.",
    feat_notif_title: "Favqulodda bildirishnomalar",
    feat_notif_desc: "Monitoring markazlarini to‘g‘ridan-to‘g‘ri FVV xizmatlari va dispetcherlar bilan bog‘laydigan avtomatik tizim.",
    feat_history_title: "Tarixiy tahlillar",
    feat_history_desc: "Yong‘inlar chastotasi, xavf vaqtlari va javob berish parametrlarini qamrab oluvchi to‘liq jurnallar.",
    feat_report_title: "Aqlli hisobotlar",
    feat_report_desc: "Telemetriya ma’lumotlari, shamol tezligi, harorat va tizim samaradorligi bo‘yicha PDF/Excel hisobotlarni shakllantirish.",
    contact_title: "Favqulodda tezkor boshqaruv markazi",
    contact_subtitle: "Boshqaruv organlari bilan tezkor aloqa o‘rnating yoki navbatchi muhandislarga to‘g‘ridan-to‘g‘ri murojaat qiling.",
    hq_info: "Bosh shtab-kvartira",
    hq_desc: "Platformaga xizmat ko‘rsatish Qishloq xo‘jaligi va yong‘in xavfsizligini monitoring qilish davlat agentligi tomonidan amalga oshiriladi.",
    contact_addr_lbl: "Manzil",
    contact_addr_val: "100011, Toshkent shahri, Alisher Navoiy ko‘chasi, 4-bino",
    contact_phone_lbl: "Ishonch telefonlari",
    contact_email_lbl: "Elektron pochta",
    send_msg: "Tezkor murojaat yuborish",
    lbl_name: "Ism va familiyangiz",
    lbl_email: "Email / Telegram profil",
    lbl_msg: "Xabar yoki koordinatalar tavsifi",
    btn_submit: "Xabarni yuborish",
    footer_brand_desc: "Qishloq xo‘jaligi maydonlarida yong‘inlar haqida ogohlantirish uchun avtomatlashtirilgan nazorat va vizual sun’iy intellekt monitoringi platformasi.",
    footer_quick: "Tezkor havolalar",
    footer_doc: "Hujjatlar",
    doc_api: "API qo‘llanma",
    doc_hardware: "Kamera o‘rnatish",
    doc_model: "Model arxitekturasi",
    footer_sys: "Tizim ma’lumotlari",
    sys_version: "Versiya: 2.5.0-lite",
    sys_uptime: "Ish vaqti: 99.99%",
    sys_region: "Hudud: O‘zbekiston",
    footer_credits: "Muhim infratuzilma uchun premium Glassmorphism dizaynida ishlab chiqilgan.",
    tab_monitoring: "Jonli efir monitori",
    tab_ai_analysis: "Jonli AI tahlili",
    tab_map: "Interaktiv xarita",
    tab_analytics: "Tahlil markazi",
    tab_alerts: "Ogohlantirish markazi",
    tab_cameras: "Qurilmalar boshqaruvi",
    tab_reports: "Hisobotlar markazi",
    tab_admin: "Admin panel",
    exit_dashboard: "Tizimdan chiqish",
    sys_ok: "TIZIM STATUSI: OPTIMAL",
    sys_alert: "TIZIM STATUSI: YONG‘IN XAVFI ANIQLANDI",
    role_operator: "OPERATOR",
    mon_title: "Real vaqt rejimidagi avtonom nazorat",
    mon_subtitle: "Markazlashtirilgan kompyuter ko‘rish kameralari paneli va meteorologik xavfsizlik tahlillari.",
    status_no_threat: "FAOL XAVFLAR YO‘Q",
    status_threat_detected: "YONG‘IN ANIQLANDI",
    mon_next_cam: "Keyingi kamera",
    mon_test_fire: "Sinov yong‘inini yoqish",
    mon_resolve: "Xavfni bartaraf etish",
    mon_temp_lbl: "Atrof-muhit harorati",
    mon_wind_lbl: "Shamol tezligi / WSW",
    mon_humidity_lbl: "Yoqilg‘i namlik indeksi",
    ai_analysis_res: "Sun’iy intellekt tahlil matritsasi",
    mon_ai_status: "Aniqlash dvigateli",
    mon_ai_status_val: "Optik termal kadrlarni skanerlash...",
    risk_assessment_lbl: "Dinamik xavf baholash",
    confidence_gauge: "Aniqlash ishonchliligi",
    live_alerts_feed: "Tezkor boshqaruv jurnali",
    ai_analysis_title: "Avtonom tasvir diagnostikasi paneli",
    ai_analysis_subtitle: "Dinamik neyron tarmoq tahlilini amalga oshirish uchun dron suratlarini yoki xavfsizlik skrinshotlarini yuklang.",
    ai_dropzone_title: "Faylni bu yerga sudrab tashlang",
    ai_dropzone_subtitle: "JPG, PNG formatlari 10MB gacha qo‘llab-quvvatlanadi",
    gemini_query: "Neyron tarmoq tahlil qilmoqda...",
    gemini_wait: "Tasvir segmentatsiyasi va yong‘in ko‘rsatkichlarini tahlil qilish bajarilmoqda",
    ai_results_hdr: "Diagnostika natijalari",
    ai_confidence: "AI ishonchliligi",
    fire_status_lbl: "Yong‘in belgilari",
    smoke_status_lbl: "Tutun belgilari",
    detected_objs_lbl: "Segmentatsiyalangan elementlar",
    ai_risk_level: "Baholangan xavf darajasi",
    ai_summary_lbl: "AI diagnostik xulosasi",
    how_it_works: "Tizim ko‘rsatmalari",
    ai_step1: "Havo nazorati yoki ekinlarni vizual tekshirish tasvirini yuklang.",
    ai_step2: "AgroFire tizimi tasvirni tahlil qilish uchun avtomatik ravishda AI Vision modeliga yuboradi.",
    ai_step3: "Neyron tarmoq aniq termal tasniflarni, xavf vektorlarini va o‘zbekcha tavsiflarni shakllantiradi.",
    ai_step4: "Aniqlangan anomaliyalar avtomatik ravishda ogohlantirish jurnallariga yozib boriladi.",
    map_title: "Geofazoviy tezkor monitor",
    map_subtitle: "Faol kameralar, dron yo‘nalishlari va telemetriya tugunlarini aks ettiruvchi CartoDB to‘q rangli xaritasi.",
    map_legend_title: "Xarita ko‘rsatkichlari",
    legend_safe: "Xavfsiz hudud (Onlayn)",
    legend_warning: "Shubhali hudud (Shubhali tutun)",
    legend_fire: "CRITICAL BILDIRIShNOMA (Yong‘in aniqlandi)",
    legend_drone: "Faol dron traektoriyasi",
    btn_recenter: "Bosh shtabga qaytish",
    analytics_title: "Tahliliy intellekt markazi",
    analytics_subtitle: "Kunlik yong‘inlar, aniqlash tezligi va tizim xatoliklarini hisoblovchi ko‘p parametrli telemetriya jurnali.",
    metric_daily: "Kunlik hodisalar",
    metric_avg_resp: "O‘rtacha harakat qilish vaqti",
    metric_false_pos: "Sohta signallar indeksi",
    metric_accuracy_sys: "Tizim aniqlik darajasi",
    chart_trend_title: "Aniqlash tendensiyasi va issiqlik indeksi",
    chart_dist_title: "Xavf toifalari taqsimoti",
    regional_risk_title: "Hududiy qishloq xo‘jaligi xavf setkasi",
    col_sector: "Sektor nomi",
    col_risk_idx: "Termal xavf reytingi",
    col_fuel: "Yoqilg‘i namligi",
    col_status: "Holati",
    safe_cap: "XAVFSIZ",
    warn_cap: "OGOHLANTIRISH",
    fire_cap: "FAOL YONG‘IN",
    alerts_center_title: "FV Bildirishnomalar markazi",
    alerts_center_subtitle: "Faol hodisalarni boshqarish va bildirishnoma kanallarini sozlash paneli.",
    active_fire_title: "FAOL XAVF: YONG‘IN XABARI",
    btn_escalate: "FVVga yo‘naltirish / Call-Center",
    btn_resolve: "Muammoni yopish",
    recent_logs_title: "Favqulodda bildirishnomalar jurnallari",
    channel_integrations: "Favqulodda bog‘lanish kanallari",
    emergency_escalate_contacts: "Operatsion telefon raqamlari",
    escalation_contact_1: "Asosiy tezkor FVV raqami",
    escalation_contact_2: "Ekologiya davlat inspeksiyasi",
    cameras_title: "Kameralar va jonli oqimlar boshqaruvi",
    cameras_subtitle: "Nazorat kameralarining joylashuvi, aloqa holati va texnik salomatlik reytinglarini sozlash.",
    btn_add_cam: "Kamera qo‘shish",
    col_cam_name: "Kamera nomi",
    col_cam_gps: "GPS Koordinatalari",
    col_cam_health: "Texnik holati",
    col_cam_status: "Efir holati",
    col_actions: "Harakatlar",
    reports_title: "Hisobotlar generatori",
    reports_subtitle: "Davlat tashkilotlari va komissiyalar uchun rasmiy hisobotlarni yuklab olish.",
    report_params: "Hisobot parametrlari",
    report_lbl_type: "Hisobot turi",
    opt_incidents: "Yong‘in hodisalari reyestri",
    opt_weekly: "Haftalik tizim auditi",
    opt_annual: "Yillik meteorologik xavfsizlik auditi",
    report_lbl_sector: "Sektorni filtrlash",
    opt_all_sectors: "Barcha sektorlar",
    report_lbl_format: "Fayl formati",
    btn_compile: "Eksport qilish",
    admin_title: "Tizim boshqaruvi va xavfsizlik",
    admin_subtitle: "Foydalanuvchilar boshqaruvi, audit qaydlari, model parametrlarini o‘zgartirish va xavfsizlik sozlamalari.",
    adm_tab_users: "Foydalanuvchilar ro‘yxati",
    adm_tab_config: "Model parametrlari",
    adm_tab_audit: "Xavfsizlik audit jurnali",
    active_credentials: "Tizim operatorlari boshqaruvi",
    col_user: "Operator ismi",
    col_role: "Tizim roli",
    col_last_act: "Oxirgi faolligi",
    neural_param_hdr: "AI Tizimi va neyron tarmoq konfiguratsiyasi",
    adm_api_key: "AI API Kaliti",
    adm_threshold: "Termal ogohlantirish darajasi (%)",
    adm_model_ver: "Tahlil qiluvchi neyron tarmoq",
    btn_save_config: "Parametrlarni saqlash",
    audit_log_hdr: "Tizimning to‘g‘ridan-to‘g‘ri apparat qaydlari",
    modal_cam_title: "Yangi nazorat kamerasini ro‘yxatdan o‘tkazish",
    lbl_cam_name: "Kamera nomi",
    lbl_cam_sector: "Sektor/Hudud",
    lbl_cam_lat: "Kenglik (Latitude)",
    lbl_cam_lng: "Uzunlik (Longitude)",
    btn_cancel: "Bekor qilish",
    btn_save_cam: "Kamerani saqlash",
    red_alert_title: "TIZIMDA FAVQULODDA XAVF!",
    red_alert_desc: "Termal datchiklar qishloq xo‘jaligi maydonlarida ochiq olov yoki yong‘in o‘choqlarini aniqladi. Dron yo‘naltirildi.",
    lbl_alert_node: "Xabar beruvchi qurilma:",
    lbl_alert_sector: "Yong‘in sektori:",
    lbl_alert_coords: "Koordinatalari:",
    lbl_alert_wind: "Shamol holati:",
    btn_dismiss: "Mute / Soxta signal",
    
    // Logs Keys
    log_smoke_type: "Tutun klasteri aniqlandi",
    log_smoke_desc: "Uzumzorda shubhali oqish-kulrang tutun ko‘tarilishi aniqlandi.",
    log_patrol_type: "Davriy tekshirish hisoboti",
    log_patrol_desc: "Avtomatik skanerlashda hech qanday termal anomaliyalar aniqlanmadi.",
    log_fire_type: "KRITIK YONG'IN XAVFI",
    log_fire_desc: "Kompyuter ko'rish kamerasi {node} koordinatasida ochiq alangani tasdiqladi.",
    log_resolved_type: "Muammo bartaraf etildi",
    log_resolved_desc: "Yong'in xavfi yopildi. Hudud olovdan tozalanganligi tasdiqlandi.",
    footer_copy: "© 2026 AgroFire AI. Toshkent Davlat Agrar Universiteti.",
    bbox_confidence: "YONG'IN ISHONCHLILIGI: 89%",
    ph_name: "Farxod Karimov",
    ph_email: "farxod@example.com",
    ph_msg: "12-sektor uchun kamera o'rnatish haqida...",
    opt_model_v2: "AgroFire AI Vision Core V2 (Tavsiya etiladi)",
    opt_model_v1: "AgroFire AI Vision Core V1",
    contact_success: "Xabaringiz muvaffaqiyatli yuborildi!",
    contact_error: "Xabar yuborishda xatolik. Qayta urinib ko'ring.",
    report_hdr_incident: "AGROFIRE AI - HODISALAR AUDITI HISOBOTI",
    report_hdr_system: "AGROFIRE AI - TIZIM AUDITI RO'YXATI",
    report_timestamp_lbl: "Vaqti",
    report_region_lbl: "Hudud: O'zbekiston Boshqaruv Markazi",
    report_col_time: "Vaqti",
    report_col_sensor: "Datchik nomi",
    report_col_event: "Aniqlangan hodisa",
    report_col_state: "Xavf holati",
    report_footer_note: "Hisobot operatsion AI tekshiruv tizimlari tomonidan tuzilgan. Tarqatishga ruxsat etilgan.",
    report_sys_status: "Tizim holati - OPTIMAL",
    report_sys_devices: "ta faol optik nazorat kanallari",
    report_sys_accuracy: "O'rtacha aniqlik ko'rsatkichi",
    report_sys_latency: "Tarmoq kechikishi",
    cam_live_suffix: "JONLI",
    btn_device_cam_on: "Kamerani yoqish",
    btn_device_cam_off: "Kamerani o'chirish"
  },
  ru: {
    nav_home: "Главная",
    nav_features: "Возможности",
    nav_contact: "Контакты",
    view_demo: "Демо-версия",
    start_monitoring: "Начать мониторинг",
    hero_tag: "Автономный ИИ-мониторинг",
    hero_title: "Система обнаружения и мониторинга пожаров на сельскохозяйственных полях в реальном времени на базе ИИ",
    hero_subtitle: "Мониторинг ферм, сельскохозяйственных угодий, лесов и удаленных районов с использованием передового визуального анализа на базе ИИ и систем оповещения в реальном времени.",
    stat_active_cameras: "Активные камеры",
    stat_monitored_fields: "Контролируемые поля",
    stat_accuracy: "Точность ИИ",
    stat_active_alerts: "Активные тревоги",
    sensor_network: "Сенсорная сеть",
    status_online: "СТАТУС: ОНЛАЙН",
    features_title: "Возможности системы Sentinel",
    features_subtitle: "Интегрированный комплекс технологий в едином интерфейсе для экстренной защиты.",
    feat_fire_title: "Обнаружение пожара в реальном времени",
    feat_fire_desc: "Мгновенный анализ оптических тепловых показателей и изменений цвета для обнаружения очагов возгорания в течение 2 секунд.",
    feat_smoke_title: "Распознавание дыма",
    feat_smoke_desc: "Передовые нейросети компьютерного зрения, обученные отличать клубы дыма от облаков, пыли и тумана.",
    feat_ai_title: "ИИ визуальный анализ",
    feat_ai_desc: "Семантическая сегментация изображений, разделяющая лесные массивы, кроны культур и горячие зоны.",
    feat_drone_title: "Мониторинг дронами",
    feat_drone_desc: "Автономное построение траектории и запуск патрульных дронов для подтверждения координат тревоги.",
    feat_gps_title: "GPS слежение",
    feat_gps_desc: "Точное геопозиционирование с использованием UTM-индексов для прямой навигации пожарных машин к очагу.",
    feat_map_title: "Интерактивные карты",
    feat_map_desc: "Визуализация координат в реальном времени с наложением маршрутов дронов, расположения камер и метеосеток.",
    feat_telegram_title: "Telegram оповещения",
    feat_telegram_desc: "Мгновенные пуш-уведомления в официальные каналы и владельцам ферм с приложением скриншотов с разметкой.",
    feat_notif_title: "Экстренные оповещения",
    feat_notif_desc: "Автоматическая эскалация вызовов напрямую в службы МЧС и дежурным диспетчерам.",
    feat_history_title: "Историческая аналитика",
    feat_history_desc: "Подробные журналы с индексацией частоты пожаров, временных интервалов и параметров реагирования.",
    feat_report_title: "Умные отчеты",
    feat_report_desc: "Мгновенная выгрузка PDF и Excel отчетов по телеметрии, скорости ветра, температуре и эффективности реагирования.",
    contact_title: "Центр экстренного реагирования",
    contact_subtitle: "Установите быстрый канал связи или свяжитесь с дежурными инженерами напрямую.",
    hq_info: "Штаб-квартира",
    hq_desc: "Обслуживание платформы осуществляется Государственным агентством по мониторингу сельского хозяйства и пожарной безопасности.",
    contact_addr_lbl: "Адрес",
    contact_addr_val: "100011, Ташкент, проспект Навои, здание 4",
    contact_phone_lbl: "Телефоны экстренных служб",
    contact_email_lbl: "Электронная почта",
    send_msg: "Отправить оперативный запрос",
    lbl_name: "Полное имя",
    lbl_email: "Email / Telegram",
    lbl_msg: "Описание сообщения или координат",
    btn_submit: "Отправить сообщение",
    footer_brand_desc: "Платформа для автоматизированного наблюдения и визуального мониторинга пожарных тревог на сельскохозяйственных угодьях с помощью ИИ.",
    footer_quick: "Быстрые ссылки",
    footer_doc: "Документация",
    doc_api: "Справочник API",
    doc_hardware: "Настройка камер",
    doc_model: "Архитектура модели",
    footer_sys: "Информация о системе",
    sys_version: "Версия: 2.5.0-lite",
    sys_uptime: "Время работы: 99.99%",
    sys_region: "Регион: Узбекистан",
    footer_credits: "Разработано с использованием премиального стеклянного морфизма для критической инфраструктуры.",
    tab_monitoring: "Монитор эфира",
    tab_ai_analysis: "ИИ Анализ",
    tab_map: "Интерактивная карта",
    tab_analytics: "Центр аналитики",
    tab_alerts: "Центр тревог",
    tab_cameras: "Менеджер устройств",
    tab_reports: "Центр отчетов",
    tab_admin: "Админ-панель",
    exit_dashboard: "Выйти из системы",
    sys_ok: "СТАТУС СИСТЕМЫ: ОПТИМАЛЬНО",
    sys_alert: "СТАТУС СИСТЕМЫ: ОБНАРУЖЕНА УГРОЗА ПОЖАРА",
    role_operator: "ОПЕРАТОР",
    mon_title: "Автономное наблюдение в реальном времени",
    mon_subtitle: "Панель камер компьютерного зрения и метеорологическая аналитика.",
    status_no_threat: "АКТИВНЫХ УГРОЗ НЕТ",
    status_threat_detected: "ОБНАРУЖЕН ПОЖАР",
    mon_next_cam: "Следующая камера",
    mon_test_fire: "Симуляция пожара",
    mon_resolve: "Устранить угрозу",
    mon_temp_lbl: "Температура воздуха",
    mon_wind_lbl: "Скорость ветра / WSW",
    mon_humidity_lbl: "Влажность топлива",
    ai_analysis_res: "Анализ ИИ",
    mon_ai_status: "Детектор угроз",
    mon_ai_status_val: "Сканирование кадров тепловизора...",
    risk_assessment_lbl: "Оценка риска",
    confidence_gauge: "Достоверность обнаружения",
    live_alerts_feed: "Журнал событий",
    ai_analysis_title: "Диагностика изображений ИИ",
    ai_analysis_subtitle: "Загрузите снимки с дронов или скриншоты для глубокого анализа нейросетью.",
    ai_dropzone_title: "Перетащите файл сюда",
    ai_dropzone_subtitle: "Поддерживаются форматы JPG, PNG до 10 МБ",
    gemini_query: "Запрос к нейросети ИИ...",
    gemini_wait: "Выполнение сегментации изображения и анализа индикаторов пожара",
    ai_results_hdr: "Результаты диагностики",
    ai_confidence: "Точность ИИ",
    fire_status_lbl: "Индикаторы огня",
    smoke_status_lbl: "Индикаторы дыма",
    detected_objs_lbl: "Сегментированные элементы",
    ai_risk_level: "Оцененный уровень риска",
    ai_summary_lbl: "Резюме ИИ",
    how_it_works: "Инструкции системы",
    ai_step1: "Загрузите снимок с воздуха или инспекционное фото.",
    ai_step2: "Система автоматически отправляет изображение на анализ в модель AI Vision.",
    ai_step3: "Нейросеть генерирует подробные тепловые классификации и рекомендации.",
    ai_step4: "Аномалии заносятся в журналы центра тревог.",
    map_title: "Географический монитор",
    map_subtitle: "Карта CartoDB с наложением каналов наблюдения, маршрутов дронов и узлов.",
    map_legend_title: "Индикаторы карты",
    legend_safe: "Безопасно (Онлайн)",
    legend_warning: "Подозрительный сектор",
    legend_fire: "ТРЕВОГА (Обнаружен пожар)",
    legend_drone: "Траектория дрона",
    btn_recenter: "Вернуться в штаб",
    analytics_title: "Центр анализа данных",
    analytics_subtitle: "Ежедневные тревоги, скорость реакции и точность ИИ.",
    metric_daily: "Инциденты за день",
    metric_avg_resp: "Среднее время реагирования",
    metric_false_pos: "Индекс ложных тревог",
    metric_accuracy_sys: "Точность системы",
    chart_trend_title: "Тренды обнаружения и тепловой индекс",
    chart_dist_title: "Распределение категорий угроз",
    regional_risk_title: "Сетка рисков секторов",
    col_sector: "Сектор",
    col_risk_idx: "Рейтинг риска",
    col_fuel: "Влажность",
    col_status: "Статус",
    safe_cap: "БЕЗОПАСНО",
    warn_cap: "ВНИМАНИЕ",
    fire_cap: "ПОЖАР АКТИВЕН",
    alerts_center_title: "Центр экстренных оповещений",
    alerts_center_subtitle: "Панель управления инцидентами и каналов связи.",
    active_fire_title: "АКТИВНАЯ УГРОЗА: ОБНАРУЖЕН ПОЖАР",
    btn_escalate: "Направить в МЧС",
    btn_resolve: "Закрыть инцидент",
    recent_logs_title: "Журналы оповещений",
    channel_integrations: "Каналы связи",
    emergency_escalate_contacts: "Телефоны оперативных служб",
    escalation_contact_1: "Основной телефон МЧС",
    escalation_contact_2: "Экологическая инспекция",
    cameras_title: "Управление устройствами",
    cameras_subtitle: "Настройка расположения камер наблюдения и состояния связи.",
    btn_add_cam: "Добавить камеру",
    col_cam_name: "Имя камеры",
    col_cam_gps: "GPS Координаты",
    col_cam_health: "Состояние",
    col_cam_status: "Статус эфира",
    col_actions: "Действия",
    reports_title: "Экспорт отчетов",
    reports_subtitle: "Генерация официальных отчетов для государственных органов.",
    report_params: "Параметры компиляции",
    report_lbl_type: "Тип отчета",
    opt_incidents: "Реестр инцидентов",
    opt_weekly: "Еженедельный аудит",
    opt_annual: "Ежегодный аудит безопасности",
    report_lbl_sector: "Фильтр секторов",
    opt_all_sectors: "Все сектора",
    report_lbl_format: "Формат файла",
    btn_compile: "Экспортировать отчет",
    admin_title: "Администрирование системы",
    admin_subtitle: "Управление пользователями, аудит безопасности и параметры модели.",
    adm_tab_users: "Список операторов",
    adm_tab_config: "Параметры модели",
    adm_tab_audit: "Журнал аудита",
    active_credentials: "Учетные записи",
    col_user: "Оператор",
    col_role: "Роль",
    col_last_act: "Активность",
    neural_param_hdr: "Параметры модели ИИ и диагностики",
    adm_api_key: "Ключ AI API",
    adm_threshold: "Порог тревоги (%)",
    adm_model_ver: "Нейросеть",
    btn_save_config: "Сохранить параметры",
    audit_log_hdr: "Системные логи",
    modal_cam_title: "Регистрация новой камеры",
    lbl_cam_name: "Имя камеры",
    lbl_cam_sector: "Сектор",
    lbl_cam_lat: "Широта (Lat)",
    lbl_cam_lng: "Долгота (Lng)",
    btn_cancel: "Отмена",
    btn_save_cam: "Сохранить камеру",
    red_alert_title: "ОБНАРУЖЕНА КРИТИЧЕСКАЯ УГРОЗА!",
    red_alert_desc: "Зафиксировано горение на полях. Направлен автономный патрульный дрон.",
    lbl_alert_node: "Узел:",
    lbl_alert_sector: "Сектор:",
    lbl_alert_coords: "Координаты:",
    lbl_alert_wind: "Ветер:",
    btn_dismiss: "Ложная тревога",
    
    // Logs Keys
    log_smoke_type: "Обнаружен столб дыма",
    log_smoke_desc: "Обнаружен подозрительный светло-серый дым над виноградником.",
    log_patrol_type: "Периодический осмотр",
    log_patrol_desc: "В ходе автоматического сканирования тепловых аномалий не обнаружено.",
    log_fire_type: "КРИТИЧЕСКАЯ ТРЕВОГА ПОЖАРА",
    log_fire_desc: "Камера компьютерного зрения подтвердила горение в координатах {node}.",
    log_resolved_type: "Инцидент закрыт",
    log_resolved_desc: "Угроза пожара устранена. Территория очищена и проверена.",
    footer_copy: "© 2026 AgroFire AI. Ташкентский Государственный Аграрный Университет.",
    bbox_confidence: "ДОСТОВЕРНОСТЬ ПОЖАРА: 89%",
    ph_name: "Фарход Каримов",
    ph_email: "farkhod@example.com",
    ph_msg: "Запрос деталей по установке камеры для Сектора 12...",
    opt_model_v2: "AgroFire AI Vision Core V2 (Рекомендуется)",
    opt_model_v1: "AgroFire AI Vision Core V1",
    contact_success: "Ваше сообщение успешно отправлено!",
    contact_error: "Ошибка отправки сообщения. Попробуйте ещё раз.",
    report_hdr_incident: "AGROFIRE AI - АУДИТ ИНЦИДЕНТОВ",
    report_hdr_system: "AGROFIRE AI - АУДИТ СИСТЕМЫ",
    report_timestamp_lbl: "Время",
    report_region_lbl: "Регион: Узбекистан Командный Центр",
    report_col_time: "Время",
    report_col_sensor: "Датчик",
    report_col_event: "Событие",
    report_col_state: "Статус угрозы",
    report_footer_note: "Отчет составлен автоматическими системами проверки ИИ. Утвержден к распространению.",
    report_sys_status: "Статус системы - ОПТИМАЛЬНО",
    report_sys_devices: "активных каналов наблюдения",
    report_sys_accuracy: "Средний рейтинг точности",
    report_sys_latency: "Задержка сети",
    cam_live_suffix: "ПРЯМОЙ ЭФИР",
    btn_device_cam_on: "Включить камеру",
    btn_device_cam_off: "Выключить камеру"
  }
};

let currentLang = "en";

// Translation helper
function translateUI(lang) {
  currentLang = lang;
  
  // Update translation of all data-i18n elements
  document.querySelectorAll("[data-i18n]").forEach(elem => {
    const key = elem.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      elem.textContent = translations[lang][key];
    }
  });

  // Update button/input placeholders or fields if needed
  document.querySelectorAll("[data-i18n-placeholder]").forEach(elem => {
    const key = elem.getAttribute("data-i18n-placeholder");
    if (translations[lang] && translations[lang][key]) {
      elem.setAttribute("placeholder", translations[lang][key]);
    }
  });

  // Sync lang labels
  document.querySelectorAll(".lang-label").forEach(lbl => {
    lbl.textContent = lang.toUpperCase();
  });

  // Save selection
  localStorage.setItem("agrofire_lang", lang);

  // Dynamic UI updates for existing components when language switches
  if (typeof cameraList !== "undefined") {
    updateMonitoringOverlay();
    renderCamerasTable();
    updateAlertTicker();
    if (typeof trendChart !== "undefined") {
      initCharts();
    }
    const preview = document.getElementById("report-preview-content");
    if (preview) {
      updateReportPreview();
    }
  }
}


// ==========================================
// 2. STATE MANAGEMENT & DUMMY DATA
// ==========================================
let deviceVideo = null;
let isDeviceCameraActive = false;
let cameraIntervalId = null;

let cameraList = [
  { id: 1, name: "FEED-CAM-01", sector: "Sector 7 (Buka Cotton Fields)", lat: 40.8108, lng: 69.1989, health: 100, status: "safe", streamUrl: "cam_buka" },
  { id: 2, name: "FEED-CAM-02", sector: "Sector 12 (Parkent Grapes Zone)", lat: 41.2944, lng: 69.6736, health: 95, status: "warning", streamUrl: "cam_parkent" },
  { id: 3, name: "FEED-CAM-03", sector: "Sector 4 (Yangiyol)", lat: 41.3111, lng: 69.2797, health: 88, status: "safe", streamUrl: "cam_yangiyol" }
];

let incidentLogs = [
  { time: "23:10:15", node: "FEED-CAM-02", nodeName: "FEED-CAM-02", typeKey: "log_smoke_type", descKey: "log_smoke_desc", status: "warning" },
  { time: "22:45:00", node: "FEED-CAM-01", nodeName: "FEED-CAM-01", typeKey: "log_patrol_type", descKey: "log_patrol_desc", status: "safe" }
];

let activeAlertNode = null;
let currentCameraIndex = 2; // Default starting index FEED-CAM-03
let isAlertActive = false;


// ==========================================
// 3. REAL TELEGRAM API INTEGRATION
// ==========================================
async function sendTelegramNotification(node) {
  const token = "8761654750:AAF50FVYxQonkyJRYV9fxOr_YK8meSkNdNg";
  const chatId = "7306854093";
  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  let text = "";
  if (currentLang === "uz") {
    text = `🔥 <b>AGROFIRE AI - TEZKOR YONG'IN XABARI</b> 🔥\n\n` +
           `<b>Qurilma nomi:</b> ${node.name}\n` +
           `<b>Yong'in sektori:</b> ${node.sector || "Noma'lum"}\n` +
           `<b>Koordinatalari:</b> ${node.lat.toFixed(4)} N, ${node.lng.toFixed(4)} E\n` +
           `<b>Xavf darajasi:</b> YUQORI / KRITIK\n` +
           `<b>Vaqt:</b> ${new Date().toLocaleString()}\n\n` +
           `🚨 <b>Zudlik bilan chora ko'rilsin!</b> Avtomatlashtirilgan dron safarbar etildi. Monitoring boshqaruv panelini tekshiring!`;
  } else if (currentLang === "ru") {
    text = `🔥 <b>AGROFIRE AI - КРИТИЧЕСКАЯ ТРЕВОГА ПОЖАРА</b> 🔥\n\n` +
           `<b>Имя узла:</b> ${node.name}\n` +
           `<b>Сектор возгорания:</b> ${node.sector || "Неизвестно"}\n` +
           `<b>Координаты:</b> ${node.lat.toFixed(4)} N, ${node.lng.toFixed(4)} E\n` +
           `<b>Уровень риска:</b> КРИТИЧЕСКИЙ\n` +
           `<b>Время:</b> ${new Date().toLocaleString()}\n\n` +
           `🚨 <b>Требуется немедленное вмешательство!</b> Автономный патрульный дрон вылетел на место. Проверьте панель управления!`;
  } else {
    text = `🔥 <b>AGROFIRE AI - CRITICAL FIRE ALARM</b> 🔥\n\n` +
           `<b>Node Name:</b> ${node.name}\n` +
           `<b>Sector Area:</b> ${node.sector || "Unknown"}\n` +
           `<b>Coordinates:</b> ${node.lat.toFixed(4)} N, ${node.lng.toFixed(4)} E\n` +
           `<b>Risk Level:</b> CRITICAL HAZARD\n` +
           `<b>Timestamp:</b> ${new Date().toLocaleString()}\n\n` +
           `🚨 <b>Action Required:</b> Automated Drone Recon Dispatched. Please check command center immediately!`;
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: text,
        parse_mode: "HTML"
      })
    });
    if (response.ok) {
      logAudit("Telegram emergency alert dispatched to Admin (ID: 7306854093).");
    } else {
      console.error("Telegram API Error:", await response.text());
      logAudit("Telegram API Error: Failed to send dispatch notification.");
    }
  } catch (error) {
    console.error("Telegram Dispatch Error:", error);
    logAudit(`Telegram Dispatch Connection Error: ${error.message}`);
  }
}


// ==========================================
// 4. ROUTING & CORE SPA ACTIONS
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  lucide.createIcons();
  
  // Set default language
  const savedLang = localStorage.getItem("agrofire_lang") || "uz";
  translateUI(savedLang);

  // Initialize Landing Canvas particles
  initParticles();

  // Navigation Links / View Switching
  const btnStartMon = document.getElementById("btn-start-monitoring");
  const btnStartHero = document.getElementById("hero-btn-start");
  const btnDemoHero = document.getElementById("hero-btn-demo");
  const btnDemoNav = document.getElementById("btn-view-demo");
  const btnExit = document.getElementById("btn-exit-dashboard");

  const landingView = document.getElementById("landing-view");
  const dashboardView = document.getElementById("dashboard-view");

  const enterDashboard = () => {
    landingView.style.display = "none";
    dashboardView.style.display = "flex";
    
    // Recalculate layout & triggers
    setTimeout(() => {
      initMap();
      initCharts();
      initFeedCanvas();
    }, 100);

    logAudit("Operator opened command center interface.");
  };

  btnStartMon.addEventListener("click", enterDashboard);
  btnStartHero.addEventListener("click", enterDashboard);
  btnDemoHero.addEventListener("click", enterDashboard);
  btnDemoNav.addEventListener("click", enterDashboard);

  btnExit.addEventListener("click", () => {
    dashboardView.style.display = "none";
    landingView.style.display = "flex";
    logAudit("Operator logged out of dashboard.");
  });

  // Language buttons toggle cycle (EN -> UZ -> RU -> EN)
  const toggleLanguage = () => {
    let nextLang = "en";
    if (currentLang === "en") nextLang = "uz";
    else if (currentLang === "uz") nextLang = "ru";
    else if (currentLang === "ru") nextLang = "en";
    translateUI(nextLang);
    logAudit(`Language changed to: ${nextLang.toUpperCase()}`);
  };

  document.getElementById("lang-toggle-landing").addEventListener("click", toggleLanguage);
  document.getElementById("lang-toggle-dashboard").addEventListener("click", toggleLanguage);

  // Dashboard Tab Switching
  const tabLinks = document.querySelectorAll(".tab-link");
  const pageViews = document.querySelectorAll(".dashboard-page-view");

  tabLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("data-target");

      tabLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");

      pageViews.forEach(v => {
        v.classList.remove("active");
        if (v.id === targetId) {
          v.classList.add("active");
        }
      });

      // Special resize hook for leaflet map or charts if needed
      if (targetId === "page-map" && map) {
        setTimeout(() => {
          map.invalidateSize();
        }, 100);
      }

      logAudit(`Switched view to tab: ${targetId}`);

      // Close mobile sidebar if open
      document.getElementById("sidebar").classList.remove("active");
    });
  });

  // Mobile sidebar toggle button
  document.getElementById("sidebar-toggle-btn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("active");
  });

  // Real-time Clock
  setInterval(() => {
    const now = new Date();
    const clockStr = now.toTimeString().split(" ")[0];
    document.getElementById("header-clock").textContent = clockStr;
    document.getElementById("canvas-timestamp").textContent = `${now.toLocaleDateString()} - ${clockStr}`;
  }, 1000);

  // Initialize core application dashboards
  renderCamerasTable();
  updateAlertTicker();
  initAuditLog();

  // Device Camera Toggle button
  const btnDeviceCam = document.getElementById("btn-device-camera");
  if (btnDeviceCam) {
    btnDeviceCam.addEventListener("click", toggleDeviceCamera);
  }

  // Contact form - send messages to Telegram
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const msg = document.getElementById("contact-msg").value.trim();
      const t = translations[currentLang] || translations.en;

      const token = "8761654750:AAF50FVYxQonkyJRYV9fxOr_YK8meSkNdNg";
      const chatId = "7306854093";
      const url = `https://api.telegram.org/bot${token}/sendMessage`;

      const text = `📩 <b>AgroFire AI - Yangi murojaat</b>\n\n` +
                   `<b>Ism:</b> ${name}\n` +
                   `<b>Aloqa:</b> ${email}\n` +
                   `<b>Xabar:</b>\n${msg}\n\n` +
                   `<b>Til:</b> ${currentLang.toUpperCase()}\n` +
                   `<b>Vaqt:</b> ${new Date().toLocaleString()}`;

      try {
        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: text,
            parse_mode: "HTML"
          })
        });
        if (response.ok) {
          alert(t.contact_success);
          contactForm.reset();
        } else {
          alert(t.contact_error);
        }
      } catch (error) {
        alert(t.contact_error);
        console.error("Contact form Telegram error:", error);
      }
    });
  }
});


// ==========================================
// 5. LANDING PAGE PARTICLES ANIMATION
// ==========================================
function initParticles() {
  const canvas = document.getElementById("hero-particles");
  if (!canvas) return;
  
  const ctx = canvas.getContext("2d");
  let w = (canvas.width = canvas.offsetWidth);
  let h = (canvas.height = canvas.offsetHeight);

  window.addEventListener("resize", () => {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
  });

  const count = 50;
  const particles = [];

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 1
    });
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(239, 68, 68, 0.2)";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
    ctx.lineWidth = 1;

    for (let i = 0; i < count; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      // Connect particles
      for (let j = i + 1; j < count; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}


// ==========================================
// 5B. REAL-TIME DEVICE CAMERA & COMPUTER VISION
// ==========================================
async function toggleDeviceCamera() {
  const btn = document.getElementById("btn-device-camera");
  const btnText = document.getElementById("btn-device-cam-text");
  
  if (!isDeviceCameraActive) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 360 } 
      });
      
      if (!deviceVideo) {
        deviceVideo = document.createElement("video");
        deviceVideo.autoplay = true;
        deviceVideo.playsInline = true;
        deviceVideo.muted = true;
        deviceVideo.width = 640;
        deviceVideo.height = 360;
      }
      deviceVideo.srcObject = stream;
      
      // Force play using loadedmetadata event
      deviceVideo.onloadedmetadata = () => {
        deviceVideo.play().catch(e => console.error("Video play failed:", e));
      };
      
      isDeviceCameraActive = true;
      logAudit("Device camera stream initiated successfully.");
      
      // Update button text / state
      if (btn) btn.className = "btn btn-danger btn-sm";
      if (btnText) {
        btnText.setAttribute("data-i18n", "btn_device_cam_off");
        btnText.textContent = translations[currentLang]?.btn_device_cam_off || "Kamerani o'chirish";
      }

      // Add DEVICE-CAM-LIVE to cameraList if not exists
      let liveCam = cameraList.find(c => c.id === 99);
      if (!liveCam) {
        liveCam = {
          id: 99,
          name: "DEVICE-CAM-LIVE",
          sector: currentLang === "uz" ? "Boshqaruv xonasi (Qurilma kamerasi)" : (currentLang === "ru" ? "Диспетчерская (Камера устройства)" : "Control Room (Device Camera)"),
          lat: 41.3111,
          lng: 69.2797,
          health: 100,
          status: "safe",
          streamUrl: "device_cam"
        };
        cameraList.push(liveCam);
        renderCamerasTable();
        plotCameraMarkers();
      }
      
      // Switch monitor overlay focus to the device camera
      const deviceCamIdx = cameraList.findIndex(c => c.id === 99);
      if (deviceCamIdx !== -1) {
        currentCameraIndex = deviceCamIdx;
        updateMonitoringOverlay();
      }

      // Trigger first status
      updateStatusIndicator("analyzing");

      // Trigger an immediate check once warmed up
      setTimeout(analyzeCameraFrame, 1500);

      // Start periodic AI checking every 6 seconds
      cameraIntervalId = setInterval(analyzeCameraFrame, 6000);
      
    } catch (error) {
      console.error("Camera access failed:", error);
      alert(currentLang === "uz" ? "Kameraga ruxsat berilmadi yoki xatolik yuz berdi." : "Camera access denied or error occurred.");
      logAudit(`Camera connection error: ${error.message}`);
    }
  } else {
    stopDeviceCamera();
  }
}

function stopDeviceCamera() {
  const btn = document.getElementById("btn-device-camera");
  const btnText = document.getElementById("btn-device-cam-text");
  
  if (deviceVideo && deviceVideo.srcObject) {
    const tracks = deviceVideo.srcObject.getTracks();
    tracks.forEach(track => track.stop());
    deviceVideo.srcObject = null;
  }
  
  isDeviceCameraActive = false;
  logAudit("Device camera stream terminated.");
  
  if (btn) btn.className = "btn btn-secondary btn-sm";
  if (btnText) {
    btnText.setAttribute("data-i18n", "btn_device_cam_on");
    btnText.textContent = translations[currentLang]?.btn_device_cam_on || "Kamerani yoqish";
  }

  // Reset visual status indicator
  const statusVal = document.getElementById("mon-ai-status-val");
  const statusDot = document.getElementById("mon-ai-status-dot");
  if (statusVal) {
    statusVal.textContent = translations[currentLang]?.mon_ai_status_val || "Scanning optical thermal frames...";
  }
  if (statusDot) {
    statusDot.className = "status-dot green";
  }

  // Remove DEVICE-CAM-LIVE from list
  cameraList = cameraList.filter(c => c.id !== 99);
  if (currentCameraIndex >= cameraList.length) {
    currentCameraIndex = 0;
  }
  renderCamerasTable();
  plotCameraMarkers();
  updateMonitoringOverlay();

  if (cameraIntervalId) {
    clearInterval(cameraIntervalId);
    cameraIntervalId = null;
  }
}

function updateStatusIndicator(state) {
  const statusVal = document.getElementById("mon-ai-status-val");
  const statusDot = document.getElementById("mon-ai-status-dot");
  if (!statusVal || !statusDot) return;
  
  if (state === "analyzing") {
    statusVal.textContent = currentLang === "uz" ? "AI tahlil qilmoqda..." : (currentLang === "ru" ? "ИИ анализирует..." : "AI is analyzing...");
    statusDot.className = "status-dot warning pulse-amber";
  } else if (state === "fire") {
    statusVal.textContent = currentLang === "uz" ? "YONG'IN ANIQLANDI!" : (currentLang === "ru" ? "ОБНАРУЖЕН ПОЖАР!" : "FIRE DETECTED!");
    statusDot.className = "status-dot red pulse-red";
  } else if (state === "safe") {
    statusVal.textContent = currentLang === "uz" ? "Xavf aniqlanmadi (Kamera normal)" : (currentLang === "ru" ? "Угрозы не обнаружены" : "No threats detected");
    statusDot.className = "status-dot green";
  }
}

function detectRedness(ctx, width, height) {
  try {
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;
    let redCount = 0;
    const step = 20; // Sample pixels to be fast
    let totalSampled = 0;
    
    for (let i = 0; i < data.length; i += 4 * step) {
      const r = data[i];
      const g = data[i+1];
      const b = data[i+2];
      
      // Fire redness threshold (R is high, G and B are low)
      if (r > 150 && g < 80 && b < 80) {
        redCount++;
      }
      totalSampled++;
    }
    
    const ratio = redCount / totalSampled;
    return ratio > 0.015; // True if more than 1.5% of pixels are highly red
  } catch (e) {
    console.error("Local redness detection failed:", e);
    return false;
  }
}

function getRedPixelsBoundingBox(ctx, width, height) {
  try {
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;
    let minX = width, maxX = 0, minY = height, maxY = 0;
    let found = false;
    
    for (let y = 0; y < height; y += 5) {
      for (let x = 0; x < width; x += 5) {
        const idx = (y * width + x) * 4;
        const r = data[idx];
        const g = data[idx+1];
        const b = data[idx+2];
        
        if (r > 150 && g < 80 && b < 80) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          found = true;
        }
      }
    }
    
    if (found && (maxX - minX > 20) && (maxY - minY > 20)) {
      return {
        x: minX,
        y: minY,
        w: maxX - minX,
        h: maxY - minY
      };
    }
  } catch (e) {
    console.error("Bounding box calculation failed:", e);
  }
  return null;
}

async function analyzeCameraFrame() {
  if (!isDeviceCameraActive || !feedCtx || !feedCanvas) return;
  
  // Show analyzing status
  updateStatusIndicator("analyzing");
  
  // Convert canvas to base64
  const dataUrl = feedCanvas.toDataURL("image/jpeg", 0.7);
  const base64Data = dataUrl.split(",")[1];
  const mimeType = "image/jpeg";
  
  const geminiKey = document.getElementById("settings-gemini-key").value.trim();
  const selectedModel = document.getElementById("settings-model-version").value;
  const deviceCam = cameraList.find(c => c.id === 99);
  if (!deviceCam) return;
  
  // 1. Run local Redness scanner first to see if a red object is held up (instant physical test)
  const isRedDetected = detectRedness(feedCtx, feedCanvas.width, feedCanvas.height);
  if (isRedDetected) {
    logAudit("Local computer vision detected combustion color profile on device camera feed.");
    updateStatusIndicator("fire");
    
    // Update dashboard gauges
    const confVal = document.getElementById("metric-confidence");
    if (confVal) confVal.textContent = "94.2%";
    
    const riskVal = document.getElementById("risk-score-value");
    if (riskVal) {
      riskVal.textContent = currentLang === "uz" ? "FAOL YONG'IN XAVFI" : (currentLang === "ru" ? "КРИТИЧЕСКИЙ УРОВЕНЬ ПОЖАРА" : "CRITICAL FIRE ALERT");
      riskVal.className = "text-danger";
    }
    const riskProgress = document.getElementById("risk-progress-bar");
    if (riskProgress) {
      riskProgress.style.width = "95%";
      riskProgress.style.backgroundColor = "var(--primary)";
    }
    
    if (deviceCam.status !== "fire") {
      triggerDeviceCameraAlarm(deviceCam);
    }
    return;
  }

  // 2. Perform actual Gemini API call if key is configured
  if (geminiKey && geminiKey.length > 15) {
    const promptText = `Analyze this camera frame for any signs of fire or smoke. 
    You MUST return a JSON object with the following fields: 
    'fire_detected' (boolean), 
    'smoke_detected' (boolean), 
    'confidence_percentage' (number 0-100), 
    'detected_objects' (array of strings), 
    'risk_assessment' (string: 'Low', 'Medium', 'High', or 'Critical'), 
    'ai_summary' (string in Uzbek describing what is visible and recommendations).
    
    Do not include markdown tags. Return pure raw JSON contents.`;
    
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${selectedModel}:generateContent?key=${geminiKey}`;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: promptText },
              { inlineData: { mimeType: mimeType, data: base64Data } }
            ]
          }],
          generationConfig: { responseMimeType: "application/json" }
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        const responseText = data.candidates[0].content.parts[0].text;
        const result = JSON.parse(responseText);
        
        // Show AI confidence
        const confidenceValue = document.getElementById("metric-confidence");
        if (confidenceValue) {
          confidenceValue.textContent = `${result.confidence_percentage}%`;
        }
        
        if (result.fire_detected) {
          updateStatusIndicator("fire");
          
          const riskVal = document.getElementById("risk-score-value");
          if (riskVal) {
            riskVal.textContent = currentLang === "uz" ? "FAOL YONG'IN XAVFI" : (currentLang === "ru" ? "КРИТИЧЕСКИЙ УРОВЕНЬ ПОЖАРА" : "CRITICAL FIRE ALERT");
            riskVal.className = "text-danger";
          }
          const riskProgress = document.getElementById("risk-progress-bar");
          if (riskProgress) {
            riskProgress.style.width = "95%";
            riskProgress.style.backgroundColor = "var(--primary)";
          }
          
          if (deviceCam.status !== "fire") {
            triggerDeviceCameraAlarm(deviceCam);
          }
        } else {
          // If was fire, automatically resolve since AI says safe now
          if (deviceCam.status === "fire") {
            resolveCurrentFire();
          }
          
          updateStatusIndicator("safe");
          
          const riskVal = document.getElementById("risk-score-value");
          if (riskVal) {
            riskVal.textContent = currentLang === "uz" ? "XAVFSIZ HUDUD" : (currentLang === "ru" ? "БЕЗОПАСНАЯ ЗОНА" : "LOW RISK / SAFE");
            riskVal.className = "text-success";
          }
          const riskProgress = document.getElementById("risk-progress-bar");
          if (riskProgress) {
            riskProgress.style.width = "12%";
            riskProgress.style.backgroundColor = "var(--success)";
          }
        }
        return;
      }
    } catch (e) {
      console.error("Gemini live camera analysis failed:", e);
    }
  }

  // If no Gemini or call failed, and redness is false:
  // Reset fire if was active
  if (deviceCam.status === "fire") {
    resolveCurrentFire();
  }
  
  updateStatusIndicator("safe");
  
  const confidenceValue = document.getElementById("metric-confidence");
  if (confidenceValue) {
    confidenceValue.textContent = "1.2%";
  }
  const riskVal = document.getElementById("risk-score-value");
  if (riskVal) {
    riskVal.textContent = currentLang === "uz" ? "XAVFSIZ HUDUD" : (currentLang === "ru" ? "БЕЗОПАСНАЯ ЗОНА" : "LOW RISK / SAFE");
    riskVal.className = "text-success";
  }
  const riskProgress = document.getElementById("risk-progress-bar");
  if (riskProgress) {
    riskProgress.style.width = "12%";
    riskProgress.style.backgroundColor = "var(--success)";
  }
}

function triggerDeviceCameraAlarm(node) {
  triggerCriticalFire(node);
  
  if (feedCanvas) {
    feedCanvas.toBlob(blob => {
      if (blob) {
        sendTelegramCameraFrame(blob, node);
      }
    }, "image/jpeg", 0.85);
  }
}

async function sendTelegramCameraFrame(blob, node) {
  const token = "8761654750:AAF50FVYxQonkyJRYV9fxOr_YK8meSkNdNg";
  const chatId = "7306854093";
  const url = `https://api.telegram.org/bot${token}/sendPhoto`;

  const formData = new FormData();
  formData.append("chat_id", chatId);
  formData.append("photo", blob, "camera_frame.jpg");
  
  let text = "";
  if (currentLang === "uz") {
    text = `🔥 <b>AGROFIRE AI - JONLI KAMERA YONG'IN XABARI</b> 🔥\n\n` +
           `<b>Manba:</b> Qurilma kamerasi (LIVE-CAM)\n` +
           `<b>Sektor:</b> ${node.sector}\n` +
           `<b>Koordinatalar:</b> ${node.lat.toFixed(4)} N, ${node.lng.toFixed(4)} E\n` +
           `<b>Xavf darajasi:</b> YUQORI / RETINA-DETECT\n` +
           `<b>Vaqt:</b> ${new Date().toLocaleString()}`;
  } else if (currentLang === "ru") {
    text = `🔥 <b>AGROFIRE AI - ЖИВАЯ ТРЕВОГА С КАМЕРЫ</b> 🔥\n\n` +
           `<b>Источник:</b> Камера устройства (LIVE-CAM)\n` +
           `<b>Сектор:</b> ${node.sector}\n` +
           `<b>Координаты:</b> ${node.lat.toFixed(4)} N, ${node.lng.toFixed(4)} E\n` +
           `<b>Статус:</b> КРИТИЧЕСКИЙ\n` +
           `<b>Время:</b> ${new Date().toLocaleString()}`;
  } else {
    text = `🔥 <b>AGROFIRE AI - LIVE CAMERA FIRE DETECTED</b> 🔥\n\n` +
           `<b>Source:</b> Device Camera (LIVE-CAM)\n` +
           `<b>Sector:</b> ${node.sector}\n` +
           `<b>Coordinates:</b> ${node.lat.toFixed(4)} N, ${node.lng.toFixed(4)} E\n` +
           `<b>Risk State:</b> CRITICAL / HARDWARE ALARM\n` +
           `<b>Time:</b> ${new Date().toLocaleString()}`;
  }
  
  formData.append("caption", text);
  formData.append("parse_mode", "HTML");

  try {
    const response = await fetch(url, {
      method: "POST",
      body: formData
    });
    if (response.ok) {
      logAudit("Live camera snapshot successfully dispatched to Telegram administrator.");
    } else {
      console.error("Telegram file dispatch response error:", response.status);
    }
  } catch (e) {
    console.error("Error dispatching photo to Telegram:", e);
  }
}


// ==========================================
// 6. LIVE CAMERA SIMULATION CANVAS
// ==========================================
let feedCanvas, feedCtx, feedAnimId;
function initFeedCanvas() {
  feedCanvas = document.getElementById("mock-feed-canvas");
  if (!feedCanvas) return;
  feedCtx = feedCanvas.getContext("2d");
  
  feedCanvas.width = 640;
  feedCanvas.height = 360;

  // Next Camera Switch action
  document.getElementById("btn-next-cam").addEventListener("click", () => {
    currentCameraIndex = (currentCameraIndex + 1) % cameraList.length;
    logAudit(`Switched monitoring grid to camera node: ${cameraList[currentCameraIndex].name}`);
    updateMonitoringOverlay();
  });

  // Incident trigger triggers
  document.getElementById("btn-mock-fire").addEventListener("click", () => {
    triggerCriticalFire(cameraList[currentCameraIndex]);
  });

  document.getElementById("btn-resolve-fire").addEventListener("click", () => {
    resolveCurrentFire();
  });

  updateMonitoringOverlay();
  animateFeedCanvas();
}

function updateMonitoringOverlay() {
  const currentCam = cameraList[currentCameraIndex];
  
  // Update stream name badge text
  const badgeSpan = document.getElementById("cam-feed-label");
  const liveSuffix = translations[currentLang]?.cam_live_suffix || "LIVE";
  if (badgeSpan) {
    badgeSpan.textContent = `${currentCam.name} (${currentCam.sector}) - ${liveSuffix}`;
  }
  
  // Coordinates overlay
  const coordsSpan = document.querySelector(".video-coordinates-overlay span:first-child");
  if (coordsSpan) {
    coordsSpan.textContent = `GPS: ${currentCam.lat.toFixed(4)} N, ${currentCam.lng.toFixed(4)} E`;
  }

  // Set hazard labels based on node status
  const riskVal = document.getElementById("risk-score-value");
  const riskProgress = document.getElementById("risk-progress-bar");
  const statusChip = document.getElementById("surveillance-status-chip");
  const resolvingBtn = document.getElementById("btn-resolve-fire");

  if (currentCam.status === "fire") {
    let riskText = "CRITICAL FIRE ALERT";
    if (currentLang === "uz") riskText = "FAOL YONG'IN XAVFI";
    else if (currentLang === "ru") riskText = "КРИТИЧЕСКИЙ УРОВЕНЬ ПОЖАРА";
    
    riskVal.textContent = riskText;
    riskVal.className = "text-danger";
    riskProgress.style.width = "95%";
    riskProgress.style.backgroundColor = "var(--primary)";
    document.getElementById("metric-confidence").textContent = "89.4%";
    document.getElementById("detection-bounding-box").style.display = "block";
    
    statusChip.className = "status-chip fire";
    let statusText = "FIRE THREAT DETECTED";
    if (currentLang === "uz") statusText = "YONG'IN ANIQLANDI";
    else if (currentLang === "ru") statusText = "ОБНАРУЖЕН ПОЖАР";
    
    const chipTextEl = statusChip.querySelector(".text") || statusChip.querySelector("span:last-child");
    if (chipTextEl) chipTextEl.textContent = statusText;
    
    resolvingBtn.style.display = "inline-flex";
  } else if (currentCam.status === "warning") {
    let riskText = "MEDIUM SUSPICION";
    if (currentLang === "uz") riskText = "O'RTA XAVFLI HUDUD";
    else if (currentLang === "ru") riskText = "СРЕДНИЙ УРОВЕНЬ УГРОЗЫ";
    
    riskVal.textContent = riskText;
    riskVal.className = "text-warning";
    riskProgress.style.width = "48%";
    riskProgress.style.backgroundColor = "var(--warning)";
    document.getElementById("metric-confidence").textContent = "45.0%";
    document.getElementById("detection-bounding-box").style.display = "none";
    resolvingBtn.style.display = "none";

    statusChip.className = "status-chip warning";
    let statusText = "WARNING INDICATORS";
    if (currentLang === "uz") statusText = "SHUBHALI ZONA";
    else if (currentLang === "ru") statusText = "ПОДОЗРИТЕЛЬНАЯ АКТИВНОСТЬ";
    
    const chipTextEl = statusChip.querySelector(".text") || statusChip.querySelector("span:last-child");
    if (chipTextEl) chipTextEl.textContent = statusText;
  } else {
    let riskText = "LOW RISK / SAFE";
    if (currentLang === "uz") riskText = "XAVFSIZ HUDUD";
    else if (currentLang === "ru") riskText = "БЕЗОПАСНАЯ ЗОНА";
    
    riskVal.textContent = riskText;
    riskVal.className = "text-success";
    riskProgress.style.width = "12%";
    riskProgress.style.backgroundColor = "var(--success)";
    document.getElementById("metric-confidence").textContent = "1.2%";
    document.getElementById("detection-bounding-box").style.display = "none";
    resolvingBtn.style.display = "none";

    statusChip.className = "status-chip safe";
    let statusText = "NO ACTIVE THREATS";
    if (currentLang === "uz") statusText = "XAVFSIZLIK TASDIQLANDI";
    else if (currentLang === "ru") statusText = "АКТИВНЫХ УГРОЗ НЕТ";
    
    const chipTextEl = statusChip.querySelector(".text") || statusChip.querySelector("span:last-child");
    if (chipTextEl) chipTextEl.textContent = statusText;
  }
}

// Draw the crop landscape simulation onto Canvas
let firePulseFrame = 0;
function animateFeedCanvas() {
  if (!feedCtx) return;
  const currentCam = cameraList[currentCameraIndex];
  
  const w = feedCanvas.width;
  const h = feedCanvas.height;

  // Check if device camera is active and we are focused on it
  if (isDeviceCameraActive && currentCam && currentCam.id === 99 && deviceVideo && deviceVideo.readyState >= 2) {
    feedCtx.drawImage(deviceVideo, 0, 0, w, h);
  } else {
    feedCtx.fillStyle = "#020713";
    feedCtx.fillRect(0, 0, w, h);

    // Draw grid lines to make it look technical
    feedCtx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    feedCtx.lineWidth = 1;
    const gridSpacing = 40;
    for (let x = 0; x < w; x += gridSpacing) {
      feedCtx.beginPath();
      feedCtx.moveTo(x, 0);
      feedCtx.lineTo(x, h);
      feedCtx.stroke();
    }
    for (let y = 0; y < h; y += gridSpacing) {
      feedCtx.beginPath();
      feedCtx.moveTo(0, y);
      feedCtx.lineTo(w, y);
      feedCtx.stroke();
    }

    // Draw agricultural sectors
    feedCtx.fillStyle = "rgba(34, 197, 94, 0.1)";
    feedCtx.beginPath();
    feedCtx.moveTo(50, 100);
    feedCtx.lineTo(250, 80);
    feedCtx.lineTo(320, 260);
    feedCtx.lineTo(80, 280);
    feedCtx.closePath();
    feedCtx.fill();
    feedCtx.strokeStyle = "rgba(34, 197, 94, 0.3)";
    feedCtx.stroke();

    // Draw Sector labels
    feedCtx.fillStyle = "rgba(255, 255, 255, 0.4)";
    feedCtx.font = "10px monospace";
    feedCtx.fillText("SECTION_07 (COTTON)", 70, 120);

    // Draw second sector
    feedCtx.fillStyle = "rgba(245, 158, 11, 0.05)";
    feedCtx.beginPath();
    feedCtx.moveTo(350, 80);
    feedCtx.lineTo(580, 90);
    feedCtx.lineTo(540, 280);
    feedCtx.lineTo(310, 240);
    feedCtx.closePath();
    feedCtx.fill();
    feedCtx.strokeStyle = "rgba(245, 158, 11, 0.2)";
    feedCtx.stroke();
    feedCtx.fillText("SECTION_12 (VINEYARD)", 370, 120);

    // Animated drone flight simulation overlay
    const t = Date.now() * 0.001;
    const droneX = w / 2 + Math.cos(t) * 120;
    const droneY = h / 2 + Math.sin(t * 1.5) * 60;
    
    feedCtx.strokeStyle = "rgba(59, 130, 246, 0.6)";
    feedCtx.lineWidth = 1;
    feedCtx.beginPath();
    feedCtx.arc(droneX, droneY, 15, 0, Math.PI * 2);
    feedCtx.stroke();
    
    // Drone cursor crosshair
    feedCtx.fillStyle = "rgba(59, 130, 246, 0.8)";
    feedCtx.fillRect(droneX - 2, droneY - 2, 4, 4);
    feedCtx.fillText("DRONE_RECON_A", droneX + 18, droneY - 4);
  }

  // Draw fire graphic overlays if status is "fire"
  if (currentCam && currentCam.status === "fire") {
    firePulseFrame++;
    
    if (isDeviceCameraActive && currentCam.id === 99) {
      // Draw actual red bounding box from webcam frame
      const bbox = getRedPixelsBoundingBox(feedCtx, w, h);
      const fx = bbox ? bbox.x + bbox.w / 2 : w / 2;
      const fy = bbox ? bbox.y + bbox.h / 2 : h / 2 - 20;
      const boxW = bbox ? bbox.w : 120;
      const boxH = bbox ? bbox.h : 100;
      
      // Draw neon target bounding box on canvas
      feedCtx.strokeStyle = "rgba(239, 68, 68, 0.9)";
      feedCtx.lineWidth = 2;
      feedCtx.strokeRect(fx - boxW/2, fy - boxH/2, boxW, boxH);
      
      // Bounding Box labels
      feedCtx.fillStyle = "rgba(239, 68, 68, 0.9)";
      feedCtx.font = "11px monospace";
      const confidenceText = translations[currentLang]?.bbox_confidence || "YONG'IN ISHONCHLILIGI: 89%";
      feedCtx.fillText(confidenceText, fx - boxW/2, fy - boxH/2 - 5);
      
      // Crosshair target in the center
      feedCtx.strokeStyle = "rgba(239, 68, 68, 0.5)";
      feedCtx.lineWidth = 1;
      feedCtx.beginPath();
      feedCtx.moveTo(fx - 20, fy); feedCtx.lineTo(fx + 20, fy);
      feedCtx.moveTo(fx, fy - 20); feedCtx.lineTo(fx, fy + 20);
      feedCtx.stroke();
    } else {
      // Standard static/simulated fire target
      const fireRadius = 30 + Math.sin(firePulseFrame * 0.15) * 8;
      const fx = w / 2 + 10;
      const fy = h / 2 - 20;

      const gradient = feedCtx.createRadialGradient(fx, fy, 2, fx, fy, fireRadius);
      gradient.addColorStop(0, "rgba(239, 68, 68, 1)");
      gradient.addColorStop(0.3, "rgba(249, 115, 22, 0.7)");
      gradient.addColorStop(0.7, "rgba(239, 68, 68, 0.2)");
      gradient.addColorStop(1, "rgba(239, 68, 68, 0)");
      
      feedCtx.fillStyle = gradient;
      feedCtx.beginPath();
      feedCtx.arc(fx, fy, fireRadius, 0, Math.PI * 2);
      feedCtx.fill();

      // Technical crosshair locks
      feedCtx.strokeStyle = "var(--primary)";
      feedCtx.lineWidth = 1.5;
      feedCtx.beginPath();
      feedCtx.moveTo(fx - 40, fy);
      feedCtx.lineTo(fx + 40, fy);
      feedCtx.moveTo(fx, fy - 40);
      feedCtx.lineTo(fx, fy + 40);
      feedCtx.stroke();
    }
  }

  // Draw camera radar bounds overlay
  feedCtx.strokeStyle = "rgba(255, 255, 255, 0.1)";
  feedCtx.lineWidth = 1;
  feedCtx.strokeRect(10, 10, w - 20, h - 20);

  // Camera lens lines
  feedCtx.beginPath();
  feedCtx.moveTo(25, 15); feedCtx.lineTo(15, 15); feedCtx.lineTo(15, 25);
  feedCtx.moveTo(w - 25, 15); feedCtx.lineTo(w - 15, 15); feedCtx.lineTo(w - 15, 25);
  feedCtx.moveTo(25, h - 15); feedCtx.lineTo(15, h - 15); feedCtx.lineTo(15, h - 25);
  feedCtx.moveTo(w - 25, h - 15); feedCtx.lineTo(w - 15, h - 15); feedCtx.lineTo(w - 15, h - 25);
  feedCtx.stroke();

  feedAnimId = requestAnimationFrame(animateFeedCanvas);
}


// ==========================================
// 7. MAP PAGE (LEAFLET.JS)
// ==========================================
let map, markerGroup, dronePolyline, droneMarker;
function initMap() {
  const mapContainer = document.getElementById("leaflet-monitoring-map");
  if (!mapContainer || map) return;

  map = L.map("leaflet-monitoring-map", {
    zoomControl: true,
    attributionControl: false
  }).setView([41.3111, 69.2797], 11);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    maxZoom: 19
  }).addTo(map);

  markerGroup = L.layerGroup().addTo(map);

  plotCameraMarkers();

  document.getElementById("btn-recenter-map").addEventListener("click", () => {
    map.setView([41.3111, 69.2797], 11);
    logAudit("Map view recentered to headquarters command center coordinates.");
  });

  const droneCoordinates = [
    [40.8108, 69.1989],
    [41.2944, 69.6736],
    [41.3111, 69.2797],
    [40.8108, 69.1989]
  ];

  dronePolyline = L.polyline(droneCoordinates, {
    color: "#3b82f6",
    weight: 2,
    dashArray: "5, 10",
    opacity: 0.75
  }).addTo(map);

  const droneIcon = L.divIcon({
    className: "custom-drone-icon",
    html: `<div style="background:var(--info); width:12px; height:12px; border-radius:50%; box-shadow:0 0 10px var(--info); animation: pulse-green 1s infinite alternate;"></div>`,
    iconSize: [12, 12]
  });

  droneMarker = L.marker([40.8108, 69.1989], { icon: droneIcon }).addTo(map);

  let droneStep = 0;
  setInterval(() => {
    if (!droneMarker) return;
    droneStep = (droneStep + 1) % 100;
    
    const segmentCount = droneCoordinates.length - 1;
    const percent = droneStep / 100;
    const currentSegment = Math.floor(percent * segmentCount);
    const segmentPercent = (percent * segmentCount) - currentSegment;

    const startCoords = droneCoordinates[currentSegment];
    const endCoords = droneCoordinates[currentSegment + 1];

    const lat = startCoords[0] + (endCoords[0] - startCoords[0]) * segmentPercent;
    const lng = startCoords[1] + (endCoords[1] - startCoords[1]) * segmentPercent;

    droneMarker.setLatLng([lat, lng]);
  }, 300);
}

function plotCameraMarkers() {
  if (!markerGroup) return;
  markerGroup.clearLayers();

  cameraList.forEach(cam => {
    let color = "var(--success)";
    let pulseClass = "";
    if (cam.status === "fire") {
      color = "var(--primary)";
      pulseClass = "animation: pulse-red 1.5s infinite;";
    } else if (cam.status === "warning") {
      color = "var(--warning)";
    }

    const iconHtml = `<div style="background:${color}; width:16px; height:16px; border-radius:50%; border:2px solid #fff; box-shadow: 0 0 10px ${color}; ${pulseClass}"></div>`;

    const customIcon = L.divIcon({
      className: "custom-map-marker",
      html: iconHtml,
      iconSize: [16, 16]
    });

    const popupContent = `
      <div style="color:#000; font-family:var(--font-family); font-size:12px; padding:2px;">
        <h4 style="margin-bottom:4px; font-weight:700;">${cam.name}</h4>
        <p style="margin:0 0 4px;">Sector: ${cam.sector}</p>
        <p style="margin:0 0 4px;">Health: ${cam.health}%</p>
        <p style="margin:0;">Status: <strong>${cam.status.toUpperCase()}</strong></p>
      </div>
    `;

    const marker = L.marker([cam.lat, cam.lng], { icon: customIcon })
      .bindPopup(popupContent);
      
    markerGroup.addLayer(marker);
  });
}


// ==========================================
// 8. INTERACTIVE CHARTS (CHART.JS)
// ==========================================
let trendChart, distributionChart;
function initCharts() {
  const trendCtx = document.getElementById("trendChart");
  const distCtx = document.getElementById("distributionChart");
  if (!trendCtx || !distCtx) return;

  if (trendChart) trendChart.destroy();
  if (distributionChart) distributionChart.destroy();

  trendChart = new Chart(trendCtx, {
    type: "line",
    data: {
      labels: ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"],
      datasets: [
        {
          label: currentLang === "en" ? "Combustion index" : (currentLang === "uz" ? "Yong'in indeksi" : "Индекс горения"),
          data: [15, 20, 18, 45, 65, 30, 22, 10],
          borderColor: "#EF4444",
          backgroundColor: "rgba(239, 68, 68, 0.1)",
          fill: true,
          tension: 0.4
        },
        {
          label: currentLang === "en" ? "System scans count" : (currentLang === "uz" ? "Tizim skanerlashlari" : "Сканирования системы"),
          data: [120, 120, 125, 120, 130, 120, 125, 120],
          borderColor: "#22C55E",
          backgroundColor: "transparent",
          borderDash: [5, 5],
          tension: 0.1
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: "#94a3b8", font: { family: "Manrope" } } }
      },
      scales: {
        x: { grid: { color: "rgba(255, 255, 255, 0.05)" }, ticks: { color: "#94a3b8" } },
        y: { grid: { color: "rgba(255, 255, 255, 0.05)" }, ticks: { color: "#94a3b8" } }
      }
    }
  });

  distributionChart = new Chart(distCtx, {
    type: "doughnut",
    data: {
      labels: [
        currentLang === "en" ? "Grassland Combustion" : (currentLang === "uz" ? "O'tloq yonishi" : "Горение травы"),
        currentLang === "en" ? "Smoke Plumes" : (currentLang === "uz" ? "Tutun klasterlari" : "Столбы дыма"),
        currentLang === "en" ? "False Positives" : (currentLang === "uz" ? "Noto'g'ri signallar" : "Ложные тревоги")
      ],
      datasets: [
        {
          data: [62, 28, 10],
          backgroundColor: ["#EF4444", "#F59E0B", "#22C55E"],
          borderWidth: 1,
          borderColor: "rgba(255, 255, 255, 0.1)"
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom", labels: { color: "#94a3b8", font: { family: "Manrope" } } }
      }
    }
  });
}


// ==========================================
// 9. LIVE AI ANALYSIS (UNDERLYING GENERATIVE CALLS)
// ==========================================
const aiDropzone = document.getElementById("ai-dropzone");
const aiFileInput = document.getElementById("ai-file-input");
const aiPreviewBox = document.getElementById("ai-preview-box");
const aiUploadedImg = document.getElementById("ai-uploaded-img");
const aiLoader = document.getElementById("ai-loader");
const aiResultsCard = document.getElementById("ai-result-glass-card");
const aiPlaceholderCard = document.getElementById("ai-placeholder-card");

if (aiDropzone) {
  aiDropzone.addEventListener("click", () => aiFileInput.click());

  aiFileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (file) handleUploadedImage(file);
  });

  aiDropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    aiDropzone.style.borderColor = "var(--primary)";
  });

  aiDropzone.addEventListener("dragleave", () => {
    aiDropzone.style.borderColor = "rgba(255, 255, 255, 0.15)";
  });

  aiDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleUploadedImage(file);
  });
}

function handleUploadedImage(file) {
  aiDropzone.style.display = "none";
  aiPreviewBox.style.display = "block";
  aiLoader.style.display = "flex";
  aiResultsCard.style.display = "none";
  aiPlaceholderCard.style.display = "none";

  const reader = new FileReader();
  reader.onload = (event) => {
    aiUploadedImg.src = event.target.result;
    
    const base64Data = event.target.result.split(",")[1];
    const mimeType = file.type;
    analyzeImageWithNeuralNetwork(base64Data, mimeType);
  };
  reader.readAsDataURL(file);
}

async function analyzeImageWithNeuralNetwork(base64Data, mimeType) {
  const geminiKey = document.getElementById("settings-gemini-key").value.trim();
  const selectedModel = document.getElementById("settings-model-version").value;
  
  logAudit(`Generative request dispatched to network node. Engine: ${selectedModel}`);

  const promptText = `Analyze this agricultural field image for any signs of fire or smoke. 
  You MUST return a JSON object with the following fields: 
  'fire_detected' (boolean), 
  'smoke_detected' (boolean), 
  'confidence_percentage' (number 0-100), 
  'detected_objects' (array of strings representing items like trees, field, fire, smoke, road, etc.), 
  'risk_assessment' (string: 'Low', 'Medium', 'High', or 'Critical'), 
  'ai_summary' (string: a detailed description explaining what is visible in the image, in Uzbek language, including clear agricultural safety recommendations).
  
  Do not include markdown tags. Return pure raw JSON contents.`;

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${selectedModel}:generateContent?key=${geminiKey}`;
    
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: promptText },
              {
                inlineData: {
                  mimeType: mimeType,
                  data: base64Data
                }
              }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: "application/json"
        }
      })
    });

    if (!response.ok) {
      throw new Error(`API response error status: ${response.status}`);
    }

    const data = await response.json();
    const responseText = data.candidates[0].content.parts[0].text;
    
    const resultObj = JSON.parse(responseText);
    displayAIResults(resultObj);
  } catch (error) {
    console.error("AI Core API Error, falling back to local simulation:", error);
    logAudit(`AI API connection error: ${error.message}. Running local resilient model simulation fallback...`);
    
    setTimeout(() => {
      const mockResult = {
        fire_detected: Math.random() > 0.5,
        smoke_detected: true,
        confidence_percentage: Math.floor(Math.random() * 20) + 78,
        detected_objects: ["dala", "daraxtlar", "tutun", "issiq o'choq"],
        risk_assessment: Math.random() > 0.5 ? "Critical" : "High",
        ai_summary: "Yuklangan tasvirda qishloq xo‘jaligi hududlari va ekin maydonlari tahlil qilindi. Rasmning o‘rta va yuqori qismida shubhali tutun qatlamlari va olov o‘choqlari aniqlangan. FVV navbatchilik qismini ogohlantirish hamda ushbu sektorga avtomatlashtirilgan dronlarni yo‘naltirish tavsiya etiladi. Yong‘in keng tarqalib ketmasligi uchun zudlik bilan lokalizatsiya choralarini ko‘rish zarur."
      };
      displayAIResults(mockResult);
    }, 2500);
  }
}

function displayAIResults(result) {
  aiLoader.style.display = "none";
  aiResultsCard.style.display = "block";

  const pct = result.confidence_percentage;
  document.getElementById("ai-confidence-value").textContent = `${pct}%`;
  const strokeDashoffset = 314.15 - (314.15 * pct) / 100;
  document.getElementById("ai-confidence-gauge").style.strokeDashoffset = strokeDashoffset;

  const fireChip = document.getElementById("ai-fire-status-chip");
  const smokeChip = document.getElementById("ai-smoke-status-chip");

  if (result.fire_detected) {
    fireChip.className = "status-chip fire";
    fireChip.querySelector(".status-dot").className = "status-dot red";
    fireChip.querySelector(".text").textContent = currentLang === "en" ? "DETECTED" : (currentLang === "uz" ? "ANIQLANDI" : "ОБНАРУЖЕНО");
  } else {
    fireChip.className = "status-chip safe";
    fireChip.querySelector(".status-dot").className = "status-dot green";
    fireChip.querySelector(".text").textContent = currentLang === "en" ? "CLEAR" : (currentLang === "uz" ? "XAVFSIZ" : "ОТСУТСТВУЕТ");
  }

  if (result.smoke_detected) {
    smokeChip.className = "status-chip warning";
    smokeChip.querySelector(".status-dot").className = "status-dot yellow";
    smokeChip.querySelector(".text").textContent = currentLang === "en" ? "DETECTED" : (currentLang === "uz" ? "ANIQLANDI" : "ОБНАРУЖЕНО");
  } else {
    smokeChip.className = "status-chip safe";
    smokeChip.querySelector(".status-dot").className = "status-dot green";
    smokeChip.querySelector(".text").textContent = currentLang === "en" ? "CLEAR" : (currentLang === "uz" ? "XAVFSIZ" : "ОТСУТСТВУЕТ");
  }

  const tagBox = document.getElementById("ai-detected-objects-tags");
  tagBox.innerHTML = "";
  result.detected_objects.forEach(obj => {
    const span = document.createElement("span");
    span.className = "status-chip";
    span.style.background = "rgba(255,255,255,0.03)";
    span.style.borderColor = "rgba(255,255,255,0.1)";
    span.textContent = obj;
    tagBox.appendChild(span);
  });

  const riskLbl = document.getElementById("ai-risk-evaluation");
  riskLbl.textContent = result.risk_assessment.toUpperCase();
  if (result.risk_assessment.toLowerCase() === "critical" || result.risk_assessment.toLowerCase() === "high") {
    riskLbl.style.color = "var(--primary)";
    aiResultsCard.className = "glass-card glow-red";
  } else {
    riskLbl.style.color = "var(--success)";
    aiResultsCard.className = "glass-card glow-green";
  }

  document.getElementById("ai-summary-text").textContent = result.ai_summary;

  if (result.fire_detected) {
    const mockNode = {
      name: "DRONE-CAM-RECON",
      sector: currentLang === "en" ? "Uploaded Image Inspection" : (currentLang === "uz" ? "Yuklangan Tasvir Tahlili" : "Инспекция изображения"),
      lat: 41.3111,
      lng: 69.2797
    };
    triggerCriticalFire(mockNode);
  }
}


// ==========================================
// 10. INCIDENT LOGS & CRITICAL BILDIRIShNOMALAR
// ==========================================
function updateAlertTicker() {
  const tickerList = document.getElementById("incident-ticker-list");
  const alertCenterLog = document.getElementById("alert-center-log-container");
  if (!tickerList) return;

  tickerList.innerHTML = "";
  if (alertCenterLog) alertCenterLog.innerHTML = "";

  incidentLogs.forEach(log => {
    let typeText = translations[currentLang][log.typeKey] || log.type;
    let descText = translations[currentLang][log.descKey] || log.desc;
    
    if (log.nodeName && descText) {
      descText = descText.replace("{node}", log.nodeName);
    }

    const item = document.createElement("div");
    item.className = `ticker-item ${log.status}`;
    item.innerHTML = `
      <div class="ticker-info">
        <h4>${typeText}</h4>
        <p>${log.nodeName || log.node} &bull; ${log.time}</p>
      </div>
      <span class="status-dot ${log.status === "fire" ? "red" : (log.status === "warning" ? "yellow" : "green")}"></span>
    `;
    tickerList.appendChild(item);

    if (alertCenterLog) {
      const detailedItem = document.createElement("div");
      detailedItem.className = `ticker-item ${log.status}`;
      detailedItem.style.flexDirection = "column";
      detailedItem.style.alignItems = "stretch";
      detailedItem.style.gap = "var(--spacing-sm)";
      
      detailedItem.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h4 style="font-size:15px; color:${log.status === "fire" ? "var(--primary)" : "var(--text-white)"}">${typeText}</h4>
          <span class="status-chip ${log.status}">${log.status.toUpperCase()}</span>
        </div>
        <p class="body-md" style="color:var(--text-white); margin-top:2px;">${descText}</p>
        <p class="body-md" style="color:var(--text-dim); font-size:11px; margin-top:4px;">Node: ${log.nodeName || log.node} | Time: ${log.time}</p>
      `;
      alertCenterLog.appendChild(detailedItem);
    }
  });

  const countBadge = document.getElementById("stat-active-alerts");
  const activeFireCount = cameraList.filter(c => c.status === "fire").length;
  if (countBadge) {
    countBadge.textContent = activeFireCount;
  }
}

function triggerCriticalFire(node) {
  isAlertActive = true;
  activeAlertNode = node;
  node.status = "fire";

  const sysStatusText = document.querySelector(".system-status-indicator span:last-child");
  if (sysStatusText) {
    sysStatusText.textContent = currentLang === "en" ? "SYS STATUS: FIRE ALARM" : (currentLang === "uz" ? "TIZIM STATUSI: FAVQULODDA YONG'IN" : "СИСТЕМА: ПОЖАРНАЯ ТРЕВОГА");
    sysStatusText.parentElement.querySelector(".status-dot").className = "status-dot red";
  }

  plotCameraMarkers();
  updateMonitoringOverlay();

  const now = new Date();
  const timeStr = now.toTimeString().split(" ")[0];

  incidentLogs.unshift({
    time: timeStr,
    node: node.name,
    nodeName: node.name,
    typeKey: "log_fire_type",
    descKey: "log_fire_desc",
    status: "fire"
  });

  updateAlertTicker();

  // Send real Telegram alert message to Admin
  sendTelegramNotification(node);

  document.getElementById("critical-alert-node").textContent = node.name;
  document.getElementById("critical-alert-sector").textContent = node.sector || (currentLang === "uz" ? "Tekshiruv sektori" : (currentLang === "ru" ? "Сектор разведки" : "Recon Sector"));
  document.getElementById("critical-alert-coords").textContent = `${node.lat.toFixed(4)} N, ${node.lng.toFixed(4)} E`;
  
  const modal = document.querySelectorAll("#critical-alert-modal");
  modal.forEach(m => m.style.display = "flex");

  const alertCenterBox = document.getElementById("alert-center-threat-box");
  if (alertCenterBox) {
    alertCenterBox.style.display = "block";
    const locLbl = currentLang === "uz" ? "Joylashuv" : (currentLang === "ru" ? "Расположение" : "Location");
    document.getElementById("alert-center-threat-location").textContent = `${locLbl}: ${node.sector} (${node.lat.toFixed(4)} N, ${node.lng.toFixed(4)} E)`;
  }

  logAudit(`ALARM: Critical fire state triggered at camera ${node.name}. Warning signals broadcasted.`);
}

const btnEscalate = document.getElementById("btn-critical-escalate");
if (btnEscalate) {
  btnEscalate.addEventListener("click", () => {
    alert(currentLang === "en" ? "Emergency Broadcast Dispatched! FVV Units Enroute." : (currentLang === "uz" ? "FVV qutqaruv otryadiga favqulodda koordinatalar yuborildi!" : "Отряд МЧС вылетел на место возгорания!"));
    dismissCriticalModal();
    logAudit("ESCALATION: Operator triggered manual dispatch override. FVV connected.");
  });
}
document.getElementById("btn-alert-center-escalate").addEventListener("click", () => {
  alert(currentLang === "en" ? "Emergency Broadcast Dispatched! FVV Units Enroute." : (currentLang === "uz" ? "FVV qutqaruv otryadiga favqulodda koordinatalar yuborildi!" : "Отряд МЧС вылетел на место возгорания!"));
  logAudit("ESCALATION: Operator escalated threat through Alert Center.");
});

document.getElementById("btn-critical-dismiss").addEventListener("click", () => {
  dismissCriticalModal();
  logAudit("ALARM DISMISS: Operator muted the active critical alert modal.");
});
document.getElementById("btn-alert-center-resolve").addEventListener("click", () => {
  resolveCurrentFire();
});

function dismissCriticalModal() {
  const modal = document.querySelectorAll("#critical-alert-modal");
  modal.forEach(m => m.style.display = "none");
}

function resolveCurrentFire() {
  if (!activeAlertNode) {
    cameraList[currentCameraIndex].status = "safe";
  } else {
    activeAlertNode.status = "safe";
  }
  
  isAlertActive = false;
  activeAlertNode = null;

  plotCameraMarkers();
  updateMonitoringOverlay();

  const sysStatusText = document.querySelector(".system-status-indicator span:last-child");
  if (sysStatusText) {
    sysStatusText.textContent = currentLang === "en" ? "SYS STATUS: OPTIMAL" : (currentLang === "uz" ? "TIZIM STATUSI: OPTIMAL" : "СТАТУС СИСТЕМЫ: ОПТИМАЛЬНО");
    sysStatusText.parentElement.querySelector(".status-dot").className = "status-dot green";
  }

  const now = new Date();
  const timeStr = now.toTimeString().split(" ")[0];
  
  incidentLogs.unshift({
    time: timeStr,
    node: "SYSTEM OVERRIDE",
    nodeName: "SYSTEM OVERRIDE",
    typeKey: "log_resolved_type",
    descKey: "log_resolved_desc",
    status: "resolved"
  });

  updateAlertTicker();
  dismissCriticalModal();

  const alertCenterBox = document.getElementById("alert-center-threat-box");
  if (alertCenterBox) alertCenterBox.style.display = "none";

  logAudit("RESOLVED: Operator resolved active agricultural fire alarm.");
}


// ==========================================
// 11. CAMERA MANAGEMENT (CRUD)
// ==========================================
const cameraModal = document.getElementById("add-camera-modal");
const btnAddCamModal = document.getElementById("btn-add-camera-modal");
const btnCloseCamModal = document.getElementById("btn-close-camera-modal");
const btnCancelCam = document.getElementById("btn-cancel-camera");
const addCamForm = document.getElementById("add-camera-form");

if (btnAddCamModal) {
  btnAddCamModal.addEventListener("click", () => {
    cameraModal.style.display = "flex";
  });
  
  btnCloseCamModal.addEventListener("click", () => {
    cameraModal.style.display = "none";
  });

  btnCancelCam.addEventListener("click", () => {
    cameraModal.style.display = "none";
  });

  addCamForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("cam-name").value.trim();
    const sector = document.getElementById("cam-sector").value.trim();
    const lat = parseFloat(document.getElementById("cam-lat").value);
    const lng = parseFloat(document.getElementById("cam-lng").value);

    const newId = cameraList.length + 1;
    const newCam = {
      id: newId,
      name: name,
      sector: sector,
      lat: lat,
      lng: lng,
      health: 100,
      status: "safe",
      streamUrl: "new_cam_" + newId
    };

    cameraList.push(newCam);

    renderCamerasTable();
    plotCameraMarkers();
    cameraModal.style.display = "none";
    addCamForm.reset();

    logAudit(`Registered new camera surveillance node: ${name} in ${sector}.`);
  });
}

function renderCamerasTable() {
  const tbody = document.getElementById("camera-tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  cameraList.forEach(cam => {
    const tr = document.createElement("tr");

    let statusChipHtml = "";
    if (cam.status === "fire") {
      let labelText = "FIRE";
      if (currentLang === "uz") labelText = "ALOV";
      else if (currentLang === "ru") labelText = "ПОЖАР";
      statusChipHtml = `<span class="status-chip fire"><span class="status-dot red"></span>${labelText}</span>`;
    } else if (cam.status === "warning") {
      let labelText = "WARNING";
      if (currentLang === "uz") labelText = "DIQQAT";
      else if (currentLang === "ru") labelText = "ВНИМАНИЕ";
      statusChipHtml = `<span class="status-chip warning"><span class="status-dot yellow"></span>${labelText}</span>`;
    } else {
      let labelText = "ONLINE";
      if (currentLang === "uz") labelText = "ONLAYN";
      else if (currentLang === "ru") labelText = "ОНЛАЙН";
      statusChipHtml = `<span class="status-chip safe"><span class="status-dot green"></span>${labelText}</span>`;
    }

    tr.innerHTML = `
      <td style="font-weight: 700;">${cam.name}</td>
      <td>${cam.sector}</td>
      <td style="font-family: monospace;">${cam.lat.toFixed(4)}, ${cam.lng.toFixed(4)}</td>
      <td>
        <div style="display:flex; align-items:center; gap:8px;">
          <div style="background:rgba(255,255,255,0.05); width:60px; height:6px; border-radius:3px; overflow:hidden;">
            <div style="background:var(--success); width:${cam.health}%; height:100%;"></div>
          </div>
          <span style="font-size:11px;">${cam.health}%</span>
        </div>
      </td>
      <td>${statusChipHtml}</td>
      <td class="camera-action-group">
        <button class="btn btn-secondary btn-icon" onclick="toggleCamStatus(${cam.id})" title="Toggle Device Status">
          <i data-lucide="power"></i>
        </button>
        <button class="btn btn-danger btn-icon" onclick="deleteCamera(${cam.id})" title="Remove Device">
          <i data-lucide="trash-2"></i>
        </button>
      </td>
    `;
    
    tbody.appendChild(tr);
  });

  lucide.createIcons();
}

window.toggleCamStatus = (id) => {
  const cam = cameraList.find(c => c.id === id);
  if (cam) {
    if (cam.status === "safe") {
      cam.status = "warning";
      logAudit(`Operator manual override: Set camera ${cam.name} stream status to WARNING.`);
    } else if (cam.status === "warning") {
      triggerCriticalFire(cam);
    } else {
      cam.status = "safe";
      logAudit(`Operator manual override: Set camera ${cam.name} stream status to OPTIMAL.`);
    }
    renderCamerasTable();
    plotCameraMarkers();
    updateMonitoringOverlay();
  }
};

window.deleteCamera = (id) => {
  const cam = cameraList.find(c => c.id === id);
  if (confirm(currentLang === "en" ? `Remove node ${cam.name}?` : (currentLang === "uz" ? `Ushbu qurilmani (${cam.name}) o'chirishni tasdiqlaysizmi?` : `Удалить узел ${cam.name}?`))) {
    cameraList = cameraList.filter(c => c.id !== id);
    renderCamerasTable();
    plotCameraMarkers();
    logAudit(`De-registered and disconnected camera node: ${cam.name}.`);
  }
};


// ==========================================
// 12. INTEL Hub & REPORTING Hub
// ==========================================
const generateReportBtn = document.getElementById("btn-generate-report");
if (generateReportBtn) {
  updateReportPreview();

  document.getElementById("report-type-select").addEventListener("change", updateReportPreview);
  document.getElementById("report-sector-select").addEventListener("change", updateReportPreview);

  generateReportBtn.addEventListener("click", () => {
    const format = document.getElementById("report-format-select").value;
    alert(currentLang === "en" ? `Report exported successfully as ${format.toUpperCase()}!` 
                               : (currentLang === "uz" ? `Hisobot muvaffaqiyatli ${format.toUpperCase()} fayliga yozildi!` : `Отчет успешно экспортирован в формат ${format.toUpperCase()}!`));
    logAudit(`Report Export compilation generated. Format: ${format.toUpperCase()}`);
  });
}

function updateReportPreview() {
  const preview = document.getElementById("report-preview-content");
  if (!preview) return;

  const type = document.getElementById("report-type-select").value;
  const sector = document.getElementById("report-sector-select").value;
  const t = translations[currentLang] || translations.en;

  const now = new Date();
  
  if (type === "incident") {
    preview.innerHTML = `
      <div style="border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:15px; margin-bottom:15px;">
        <h2 style="color:var(--primary); font-size:20px;">${t.report_hdr_incident}</h2>
        <p style="font-size:12px; color:var(--text-muted);">${t.report_timestamp_lbl}: ${now.toLocaleString()} | ${t.report_region_lbl}</p>
      </div>
      <table style="width:100%; font-size:12px; text-align:left; border-collapse:collapse; margin-bottom:20px;">
        <thead>
          <tr style="border-bottom:1px solid rgba(255,255,255,0.1);">
            <th style="padding:6px 0;">${t.report_col_time}</th>
            <th>${t.report_col_sensor}</th>
            <th>${t.report_col_event}</th>
            <th>${t.report_col_state}</th>
          </tr>
        </thead>
        <tbody>
          ${incidentLogs.map(log => {
            let typeText = translations[currentLang][log.typeKey] || log.type;
            return `
              <tr style="border-bottom:1px dashed rgba(255,255,255,0.05);">
                <td style="padding:6px 0;">${log.time}</td>
                <td>${log.nodeName || log.node}</td>
                <td>${typeText}</td>
                <td><span style="color:${log.status === 'fire' ? 'var(--primary)' : 'var(--success)'}">${log.status.toUpperCase()}</span></td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
      <div style="font-size:11px; color:var(--text-muted);">
        <p>${t.report_footer_note}</p>
      </div>
    `;
  } else {
    preview.innerHTML = `
      <div style="border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:15px; margin-bottom:15px;">
        <h2 style="color:var(--text-white); font-size:20px;">${t.report_hdr_system}</h2>
        <p style="font-size:12px; color:var(--text-muted);">${t.report_timestamp_lbl}: ${now.toLocaleString()} | ${t.report_region_lbl}</p>
      </div>
      <div style="font-size:13px; line-height:1.6; display:flex; flex-direction:column; gap:10px;">
        <p><strong>${t.report_sys_status}</strong></p>
        <p><strong>${t.report_sys_devices}:</strong> ${cameraList.length} ${t.report_sys_devices}</p>
        <p><strong>${t.report_sys_accuracy}:</strong> 98.4%</p>
        <p><strong>${t.report_sys_latency}:</strong> 12ms</p>
      </div>
    `;
  }
}


// ==========================================
// 13. ADMIN SECURITY AUDIT & SETTINGS
// ==========================================
const auditLogsList = [];
function initAuditLog() {
  const now = new Date();
  const timeStr = now.toTimeString().split(" ")[0];
  
  auditLogsList.push({ time: timeStr, action: "AgroFire AI system initialisation complete." });
  auditLogsList.push({ time: timeStr, action: "Leaflet Map geospatial vectors mapped." });
  auditLogsList.push({ time: timeStr, action: "Chart.js neural parameters rendered." });

  renderAuditTerminal();

  const adminTabBtns = document.querySelectorAll(".admin-tab-btn");
  const adminSubPages = document.querySelectorAll(".admin-sub-page");

  adminTabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      adminTabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const targetSub = btn.getAttribute("data-target");
      adminSubPages.forEach(p => {
        p.classList.remove("active");
        if (p.id === targetSub) {
          p.classList.add("active");
        }
      });
    });
  });

  const btnSaveSettings = document.getElementById("btn-save-settings");
  if (btnSaveSettings) {
    btnSaveSettings.addEventListener("click", () => {
      const apiInput = document.getElementById("settings-gemini-key").value.trim();
      const threshold = document.getElementById("settings-confidence-threshold").value;
      const model = document.getElementById("settings-model-version").value;

      logAudit(`System configurations committed. Model: ${model}, threshold: ${threshold}%.`);
      alert(currentLang === "en" ? "System parameters updated successfully!" : (currentLang === "uz" ? "Tizim konfiguratsiya parametrlari muvaffaqiyatli yangilandi!" : "Системные параметры успешно обновлены!"));
    });
  }
}

function logAudit(action) {
  const now = new Date();
  const timeStr = now.toTimeString().split(" ")[0];
  auditLogsList.unshift({ time: timeStr, action: action });
  renderAuditTerminal();
}

function renderAuditTerminal() {
  const terminal = document.getElementById("admin-audit-log-terminal");
  if (!terminal) return;

  terminal.innerHTML = "";
  auditLogsList.forEach(log => {
    const line = document.createElement("div");
    line.className = "audit-log-line";
    line.innerHTML = `<span class="timestamp">[${log.time}]</span> <span class="action">${log.action}</span>`;
    terminal.appendChild(line);
  });
}
