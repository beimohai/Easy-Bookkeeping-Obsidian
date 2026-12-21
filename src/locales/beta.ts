/*
 * Easy-Bookkeeping-Obsidian
 * Copyright (C) 2025 Bei Mohai (beimohai)
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 */

/** English, Traditional Chinese, French, Russian, Spanish, Arabic, Japanese, Korean, German, Portuguese, Persian. */
const entries: Record<string, string> = {
  "Beta功能": "Beta features|Beta功能|Fonctions bêta|Бета-функции|Funciones beta|ميزات تجريبية|ベータ機能|베타 기능|Beta-Funktionen|Recursos beta|قابلیت‌های بتا",
  "启用Beta功能": "Enable beta features|啟用Beta功能|Activer les fonctions bêta|Включить бета-функции|Activar funciones beta|تفعيل الميزات التجريبية|ベータ機能を有効化|베타 기능 사용|Beta-Funktionen aktivieren|Ativar recursos beta|فعال‌سازی قابلیت‌های بتا",
  "默认关闭，按需启用。关闭仅隐藏入口，保留已有账目和配置。": "Off by default. Enable only what you need. Disabling hides entry points and retains records and settings.|預設關閉，按需啟用。關閉僅隱藏入口，保留既有帳目和設定。|Désactivé par défaut. Activez selon vos besoins. La désactivation masque les accès et conserve les données.|По умолчанию выключено. Включайте нужное. Отключение скрывает доступ, сохраняя записи и настройки.|Desactivado por defecto. Activa solo lo necesario. Al desactivar se ocultan los accesos y se conservan los datos.|معطلة افتراضيًا. فعّل ما تحتاجه. التعطيل يخفي المداخل ويحفظ السجلات والإعدادات.|初期状態では無効です。必要な機能だけ有効にしてください。無効化しても記録と設定は保持されます。|기본적으로 꺼져 있습니다. 필요한 기능만 켜세요. 꺼도 기록과 설정은 유지됩니다.|Standardmäßig aus. Aktivieren Sie nur Benötigtes. Deaktivieren blendet Zugänge aus und behält Daten.|Desativado por padrão. Ative conforme necessário. Desativar oculta os acessos e mantém dados e configurações.|پیش‌فرض خاموش است. فقط موارد لازم را فعال کنید. غیرفعال‌سازی ورودی‌ها را پنهان و داده‌ها و تنظیمات را حفظ می‌کند.",
  "请先在设置中启用对应Beta功能": "Enable the corresponding beta feature in settings first|請先在設定中啟用對應Beta功能|Activez d’abord la fonction bêta dans les paramètres|Сначала включите нужную бета-функцию в настройках|Activa primero la función beta correspondiente en ajustes|فعّل الميزة التجريبية المقابلة في الإعدادات أولاً|設定で該当するベータ機能を有効にしてください|설정에서 해당 베타 기능을 먼저 켜세요|Aktivieren Sie zuerst die entsprechende Beta-Funktion|Ative primeiro o recurso beta correspondente nas configurações|ابتدا قابلیت بتای مربوط را در تنظیمات فعال کنید",
  "笔记账目嵌入": "Ledger note embeds|筆記帳目嵌入|Intégration dans les notes|Встраивание записей в заметки|Registros incrustados en notas|تضمين السجلات في الملاحظات|ノートへの取引埋め込み|노트에 거래 삽입|Buchungen in Notizen einbetten|Registros incorporados em notas|جاسازی تراکنش‌ها در یادداشت",
  "扩展周期统计": "Extended period statistics|擴充週期統計|Statistiques de période étendues|Расширенная статистика периодов|Estadísticas de períodos ampliadas|إحصاءات الفترات الموسعة|期間統計の拡張|확장 기간 통계|Erweiterte Zeitraumstatistik|Estatísticas de período ampliadas|آمار دوره‌ای پیشرفته",
  "高级显示设置": "Advanced display settings|進階顯示設定|Affichage avancé|Расширенные настройки отображения|Ajustes de visualización avanzados|إعدادات العرض المتقدمة|表示の詳細設定|고급 표시 설정|Erweiterte Anzeigeeinstellungen|Configurações avançadas de exibição|تنظیمات پیشرفته نمایش",
  "预览": "Preview|預覽|Aperçu|Предпросмотр|Vista previa|معاينة|プレビュー|미리 보기|Vorschau|Prévia|پیش‌نمایش",
  "原文": "Source|原文|Source|Исходный текст|Texto original|النص الأصلي|原文|원문|Quelltext|Texto original|متن اصلی",
  "设置": "Settings|設定|Paramètres|Настройки|Ajustes|الإعدادات|設定|설정|Einstellungen|Configurações|تنظیمات"
};
export const BETA_TRANSLATIONS: Record<string, string[]> = Object.fromEntries(Object.entries(entries).map(([key, value]) => [key, value.split("|")]));
