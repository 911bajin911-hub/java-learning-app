import { Exercise } from "@/types/exercise";

export const chapter20Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "20-mc-1",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nLocalDate date = LocalDate.of(2024, 1, 31);\nLocalDate result = date.plusMonths(1);\nSystem.out.println(result);\n```",
    options: ["2024-02-29", "2024-02-28", "2024-03-01", "DateTimeException が発生する"],
    correctIndexes: [0],
    explanation:
      "2024年はうるう年なので2月は29日まであります。LocalDate.plusMonths(1) は月を加算した結果、日がその月の最大日数を超える場合は最大日数に調整されます。1月31日に1か月加算すると、2月29日（うるう年）に調整されます。2024年がうるう年でなければ2月28日になります。",
  },
  {
    type: "multiple_choice",
    id: "20-mc-2",
    question:
      "java.time パッケージのクラスに関する説明として正しいものはどれですか？（すべて選択）",
    options: [
      "LocalDate、LocalTime、LocalDateTime はすべてイミュータブルである",
      "LocalDateTime はタイムゾーン情報を含む",
      "ZonedDateTime はタイムゾーン情報を含む",
      "Instant はエポックからの経過時間を表す",
    ],
    correctIndexes: [0, 2, 3],
    explanation:
      "java.time パッケージのクラスはすべてイミュータブル（不変）かつスレッドセーフです。LocalDateTime はタイムゾーン情報を含みません（ローカル日時のみ）。ZonedDateTime はタイムゾーン情報を含みます。Instant はUTCのエポック（1970-01-01T00:00:00Z）からの経過時間を表します。",
  },
  {
    type: "multiple_choice",
    id: "20-mc-3",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nLocalTime time1 = LocalTime.of(10, 30);\nLocalTime time2 = LocalTime.of(14, 45);\nDuration duration = Duration.between(time1, time2);\nSystem.out.println(duration.toHours() + \"時間\" + (duration.toMinutesPart()) + \"分\");\n```",
    options: ["4時間15分", "4時間45分", "3時間15分", "コンパイルエラー"],
    correctIndexes: [0],
    explanation:
      "Duration.between(time1, time2) は2つの時刻間の期間を計算します。10:30から14:45までは4時間15分です。toHours() は合計時間数（4）、toMinutesPart() は時間を除いた分の部分（15）を返します。toMinutesPart() はJava 9以降で使用可能です。",
  },
  {
    type: "multiple_choice",
    id: "20-mc-4",
    question:
      "Period と Duration の違いについて正しい説明はどれですか？（すべて選択）",
    options: [
      "Period は年・月・日ベースの期間を表す",
      "Duration は時間・分・秒ベースの期間を表す",
      "Period は LocalTime に適用できる",
      "Duration は LocalDate に直接適用できる",
    ],
    correctIndexes: [0, 1],
    explanation:
      "Period は日付ベース（年・月・日）の期間を表し、LocalDate や LocalDateTime に適用できます。Duration は時間ベース（時・分・秒・ナノ秒）の期間を表し、LocalTime や LocalDateTime に適用できます。Period を LocalTime に、Duration を LocalDate に直接適用すると UnsupportedTemporalTypeException が発生します。",
  },
  {
    type: "multiple_choice",
    id: "20-mc-5",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nLocalDate date = LocalDate.of(2024, 3, 15);\nDateTimeFormatter formatter = DateTimeFormatter.ofPattern(\"yyyy/MM/dd (E)\", Locale.JAPANESE);\nSystem.out.println(date.format(formatter));\n```",
    options: [
      "2024/03/15 (金)",
      "2024/3/15 (Fri)",
      "2024/03/15 (Fri)",
      "2024/03/15 (Friday)",
    ],
    correctIndexes: [0],
    explanation:
      "DateTimeFormatter.ofPattern() でカスタムフォーマットを指定できます。MMは2桁の月、ddは2桁の日、Eは曜日の短縮名を表します。Locale.JAPANESE を指定しているため、曜日は日本語で「金」と表示されます。2024年3月15日は金曜日です。",
  },
  {
    type: "fill_in_blank",
    id: "20-fb-1",
    description:
      "現在の日付と時刻を取得し、ISO形式で表示するコードを完成させてください。",
    code: `LocalDateTime now = LocalDateTime.____();
DateTimeFormatter formatter = DateTimeFormatter.____();
System.out.println(now.format(formatter));
// 例: 2024-03-15T10:30:00`,
    blanks: [
      { id: "b1", acceptedAnswers: ["now"] },
      { id: "b2", acceptedAnswers: ["ISO_LOCAL_DATE_TIME", "ofPattern(\"yyyy-MM-dd'T'HH:mm:ss\")"] },
    ],
    explanation:
      "LocalDateTime.now() は現在の日付と時刻を取得します。DateTimeFormatter.ISO_LOCAL_DATE_TIME は標準のISO-8601フォーマット（例：2024-03-15T10:30:00）です。DateTimeFormatter には多くの定義済みフォーマッターが用意されています。",
  },
  {
    type: "fill_in_blank",
    id: "20-fb-2",
    description:
      "文字列を LocalDate に変換するコードを完成させてください。",
    code: `String dateStr = "2024-12-25";
LocalDate date = LocalDate.____(dateStr);
System.out.println(date.getMonth()); // DECEMBER
System.out.println(date.____());     // 25`,
    blanks: [
      { id: "b1", acceptedAnswers: ["parse"] },
      { id: "b2", acceptedAnswers: ["getDayOfMonth"] },
    ],
    explanation:
      "LocalDate.parse() は文字列をLocalDateに変換します。デフォルトではISO-8601形式（yyyy-MM-dd）を期待します。getMonth() はMonth列挙型（DECEMBER）を返し、getDayOfMonth() は日（25）をintで返します。カスタム形式の場合はparse(dateStr, formatter)を使用します。",
  },
  {
    type: "fill_in_blank",
    id: "20-fb-3",
    description:
      "2つの日付間の期間を求め、年数と月数を表示するコードを完成させてください。",
    code: `LocalDate start = LocalDate.of(2020, 4, 1);
LocalDate end = LocalDate.of(2024, 12, 31);
Period period = Period.____(start, end);
System.out.println(period.____() + "年" + period.____() + "ヶ月");`,
    blanks: [
      { id: "b1", acceptedAnswers: ["between"] },
      { id: "b2", acceptedAnswers: ["getYears"] },
      { id: "b3", acceptedAnswers: ["getMonths"] },
    ],
    explanation:
      "Period.between(start, end) は2つの日付間の期間をPeriodオブジェクトとして返します。getYears() は年の部分、getMonths() は月の部分（年を除いた残り）を返します。2020-04-01 から 2024-12-31 は4年8ヶ月30日です。getYears()は4、getMonths()は8を返します。",
  },
  {
    type: "code_writing",
    id: "20-cw-1",
    description:
      "指定された誕生日（LocalDate）から現在の年齢を計算し、次の誕生日までの日数も表示するプログラムを書いてください。誕生日は 1995年6月15日 とします。",
    starterCode: `import java.time.*;
import java.time.temporal.ChronoUnit;

public class BirthdayCalculator {
    public static void main(String[] args) {
        LocalDate birthday = LocalDate.of(1995, 6, 15);
        LocalDate today = LocalDate.now();
        // ここにコードを書いてください

    }
}`,
    keywords: ["Period.between", "ChronoUnit.DAYS", "withYear", "getYears"],
    sampleAnswer: `import java.time.*;
import java.time.temporal.ChronoUnit;

public class BirthdayCalculator {
    public static void main(String[] args) {
        LocalDate birthday = LocalDate.of(1995, 6, 15);
        LocalDate today = LocalDate.now();

        int age = Period.between(birthday, today).getYears();
        System.out.println("年齢: " + age + "歳");

        LocalDate nextBirthday = birthday.withYear(today.getYear());
        if (!nextBirthday.isAfter(today)) {
            nextBirthday = nextBirthday.plusYears(1);
        }
        long daysUntil = ChronoUnit.DAYS.between(today, nextBirthday);
        System.out.println("次の誕生日まで: " + daysUntil + "日");
    }
}`,
    explanation:
      "Period.between() で2つの日付間の期間を計算し、getYears() で年齢を取得します。次の誕生日は、今年の誕生日がまだ来ていなければ今年の日付、過ぎていれば来年の日付になります。withYear() で年だけを変更し、ChronoUnit.DAYS.between() で日数差を計算します。",
  },
  {
    type: "code_writing",
    id: "20-cw-2",
    description:
      "異なるタイムゾーン間の時刻変換を行うプログラムを書いてください。東京（Asia/Tokyo）の現在時刻を取得し、ニューヨーク（America/New_York）とロンドン（Europe/London）の時刻に変換して表示してください。表示形式は「都市名: yyyy-MM-dd HH:mm:ss z」としてください。",
    starterCode: `import java.time.*;
import java.time.format.DateTimeFormatter;

public class TimeZoneConverter {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    keywords: ["ZonedDateTime", "ZoneId.of", "withZoneSameInstant", "DateTimeFormatter"],
    sampleAnswer: `import java.time.*;
import java.time.format.DateTimeFormatter;

public class TimeZoneConverter {
    public static void main(String[] args) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss z");

        ZonedDateTime tokyo = ZonedDateTime.now(ZoneId.of("Asia/Tokyo"));
        ZonedDateTime newYork = tokyo.withZoneSameInstant(ZoneId.of("America/New_York"));
        ZonedDateTime london = tokyo.withZoneSameInstant(ZoneId.of("Europe/London"));

        System.out.println("東京: " + tokyo.format(formatter));
        System.out.println("ニューヨーク: " + newYork.format(formatter));
        System.out.println("ロンドン: " + london.format(formatter));
    }
}`,
    explanation:
      "ZonedDateTime.now(ZoneId.of(\"Asia/Tokyo\")) で東京の現在時刻を取得します。withZoneSameInstant() は同じ瞬間（Instant）を別のタイムゾーンで表現します。withZoneSameLocal() は同じローカル時刻を別のタイムゾーンに設定するため、用途が異なります。DateTimeFormatter の \"z\" パターンはタイムゾーン略称（JST, EST等）を表示します。",
  },
  // ---- 以下、追加問題 ----
  {
    type: "multiple_choice",
    id: "20-mc-6",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nLocalDate date = LocalDate.of(2024, 1, 31);\nLocalDate result = date.plusMonths(1).plusMonths(1);\nSystem.out.println(result);\n```",
    options: ["2024-03-29", "2024-03-31", "2024-03-28", "2024-04-01"],
    correctIndexes: [0],
    explanation:
      "まず 2024-01-31 に1か月を足すと 2024-02-29（うるう年のため）。次に 2024-02-29 に1か月を足すと 2024-03-29 になります。注意すべきは、一度調整された日付から再度月を加算する点です。直接2か月を足した場合（plusMonths(2)）は 2024-03-31 になるため、結果が異なります。",
  },
  {
    type: "multiple_choice",
    id: "20-mc-7",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nLocalDate date = LocalDate.of(2024, 2, 29);\nLocalDate nextYear = date.plusYears(1);\nSystem.out.println(nextYear);\n```",
    options: ["2025-02-28", "2025-03-01", "2025-02-29", "DateTimeException が発生する"],
    correctIndexes: [0],
    explanation:
      "2024年はうるう年で2月29日が存在しますが、2025年はうるう年ではないため2月29日は存在しません。plusYears(1)は2月の最終日である2月28日に調整します。日付の自動調整はjava.timeのAPIの重要な特徴です。",
  },
  {
    type: "multiple_choice",
    id: "20-mc-8",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nLocalTime time = LocalTime.of(23, 30);\nLocalTime result = time.plusHours(2);\nSystem.out.println(result);\n```",
    options: ["01:30", "25:30", "DateTimeException が発生する", "23:30"],
    correctIndexes: [0],
    explanation:
      "LocalTimeは0:00から23:59:59.999999999の範囲で循環します。23:30に2時間を足すと、翌日の01:30になります。ただしLocalTimeは日付情報を持たないため、日が変わったことは記録されません。日付の変更を追跡する必要がある場合はLocalDateTimeを使用してください。",
  },
  {
    type: "multiple_choice",
    id: "20-mc-9",
    question:
      "Instantに関する説明として正しいものをすべて選びなさい。",
    options: [
      "InstantはUTCタイムラインの一点を表す",
      "Instant.now()で現在時刻を取得できる",
      "Instantには年・月・日のフィールドがある",
      "InstantとZonedDateTimeは相互に変換できる",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "InstantはUTC（協定世界時）のタイムライン上の一点をナノ秒精度で表します。Instant.now()で現在のUTC時刻を取得できます。Instantは年・月・日のフィールドを持ちません（エポック秒とナノ秒のみ）。atZone(ZoneId)でZonedDateTimeに変換でき、ZonedDateTime.toInstant()で逆変換もできます。",
  },
  {
    type: "multiple_choice",
    id: "20-mc-10",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nDuration d = Duration.ofDays(1);\nSystem.out.println(d);\nSystem.out.println(d.toHours());\n```",
    options: [
      "PT24H\\n24",
      "P1D\\n24",
      "PT24H\\n1",
      "P1D\\n1",
    ],
    correctIndexes: [0],
    explanation:
      "Duration.ofDays(1)は24時間のDurationを作成しますが、内部的には時間ベースで保持されます。toString()はISO-8601のDuration形式でPT24H（Period of Time 24 Hours）を返します。一方、Period.ofDays(1)のtoString()はP1Dとなります。DurationはPT表記、PeriodはP表記という違いがあります。toHours()は合計時間数24を返します。",
  },
  {
    type: "multiple_choice",
    id: "20-mc-11",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nLocalDate date = LocalDate.of(2024, 3, 15);\nTemporalAdjuster adjuster = TemporalAdjusters.lastDayOfMonth();\nSystem.out.println(date.with(adjuster));\n```",
    options: ["2024-03-31", "2024-03-30", "2024-03-15", "コンパイルエラー"],
    correctIndexes: [0],
    explanation:
      "TemporalAdjusters.lastDayOfMonth()はその月の最終日に調整するTemporalAdjusterを返します。2024年3月の最終日は31日です。他にもfirstDayOfMonth()、firstDayOfNextMonth()、next(DayOfWeek)、previous(DayOfWeek)などの便利な調整器があります。with()メソッドで日時オブジェクトに適用します。",
  },
  {
    type: "multiple_choice",
    id: "20-mc-12",
    question:
      "次のうち、DateTimeExceptionがスローされるコードはどれですか？（すべて選択）",
    options: [
      "LocalDate.of(2024, 13, 1)",
      "LocalDate.of(2023, 2, 29)",
      "LocalTime.of(25, 0)",
      "LocalDate.of(2024, 2, 29)",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "LocalDate.of(2024, 13, 1)は月が13で不正です。LocalDate.of(2023, 2, 29)は2023年がうるう年でないため2月29日は存在しません。LocalTime.of(25, 0)は時が25で不正です。LocalDate.of(2024, 2, 29)は2024年がうるう年のため有効です。ファクトリメソッドは入力値を厳密に検証します。",
  },
  {
    type: "multiple_choice",
    id: "20-mc-13",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nLocalDate d1 = LocalDate.of(2024, 3, 15);\nLocalDate d2 = LocalDate.of(2024, 3, 15);\nSystem.out.println(d1 == d2);\nSystem.out.println(d1.equals(d2));\nSystem.out.println(d1.compareTo(d2));\n```",
    options: [
      "false\\ntrue\\n0",
      "true\\ntrue\\n0",
      "false\\nfalse\\n0",
      "実装依存\\ntrue\\n0",
    ],
    correctIndexes: [3],
    explanation:
      "LocalDate.of()が毎回新しいインスタンスを返すかキャッシュされたインスタンスを返すかは実装依存です。equals()は値が同じならtrue、compareTo()は同じ日付なら0を返します。java.timeのクラスは値ベースのクラスであるため、==ではなくequals()で比較すべきです。Java仕様では値ベースクラスに==を使うべきではないと明記されています。",
  },
  {
    type: "fill_in_blank",
    id: "20-fb-4",
    description:
      "ChronoUnitを使って2つの日付間の日数を計算するコードを完成させてください。",
    code: `LocalDate start = LocalDate.of(2024, 1, 1);
LocalDate end = LocalDate.of(2024, 12, 31);
long days = ChronoUnit.____(start, end);
System.out.println("日数: " + days); // 365`,
    blanks: [
      { id: "b1", acceptedAnswers: ["DAYS.between"] },
    ],
    explanation:
      "ChronoUnit.DAYS.between(start, end)は2つの日付間の日数を計算します。ChronoUnitにはDAYS, WEEKS, MONTHS, YEARS, HOURS, MINUTES, SECONDS などがあり、それぞれの単位で期間を計算できます。2024年はうるう年のため、1月1日から12月31日までは365日です（1月1日を含まない）。",
  },
  {
    type: "fill_in_blank",
    id: "20-fb-5",
    description:
      "カスタムフォーマッターを使って文字列をLocalDateTimeに変換するコードを完成させてください。",
    code: `String dateTimeStr = "2024年03月15日 14時30分";
DateTimeFormatter formatter = DateTimeFormatter.____("yyyy年MM月dd日 HH時mm分");
LocalDateTime dateTime = LocalDateTime.____(dateTimeStr, formatter);
System.out.println(dateTime); // 2024-03-15T14:30`,
    blanks: [
      { id: "b1", acceptedAnswers: ["ofPattern"] },
      { id: "b2", acceptedAnswers: ["parse"] },
    ],
    explanation:
      "DateTimeFormatter.ofPattern()でカスタムの日時パターンを指定できます。yyyy=4桁の年、MM=2桁の月、dd=2桁の日、HH=24時間制の時、mm=分を表します。LocalDateTime.parse(text, formatter)で指定フォーマットの文字列をLocalDateTimeに変換します。パターンが一致しない場合はDateTimeParseExceptionがスローされます。",
  },
  {
    type: "fill_in_blank",
    id: "20-fb-6",
    description:
      "TemporalAdjustersを使って次の月曜日の日付を取得するコードを完成させてください。",
    code: `LocalDate today = LocalDate.of(2024, 3, 15); // 金曜日
LocalDate nextMonday = today.____(TemporalAdjusters.____(DayOfWeek.MONDAY));
System.out.println(nextMonday); // 2024-03-18`,
    blanks: [
      { id: "b1", acceptedAnswers: ["with"] },
      { id: "b2", acceptedAnswers: ["next"] },
    ],
    explanation:
      "with(TemporalAdjuster)メソッドで日時の調整を行います。TemporalAdjusters.next(DayOfWeek)は指定した曜日の次の出現日を返します（当日は含まない）。当日も含める場合はnextOrSame()を使用します。previous()とpreviousOrSame()は過去方向に同じ動作をします。",
  },
  {
    type: "fill_in_blank",
    id: "20-fb-7",
    description:
      "Duration.between()を使ってInstant間の時間差を求めるコードを完成させてください。",
    code: `Instant start = Instant.____();
// 何かの処理
Thread.sleep(1500);
Instant end = Instant.____();
Duration elapsed = Duration.____(start, end);
System.out.println("経過: " + elapsed.____() + "ミリ秒");`,
    blanks: [
      { id: "b1", acceptedAnswers: ["now"] },
      { id: "b2", acceptedAnswers: ["now"] },
      { id: "b3", acceptedAnswers: ["between"] },
      { id: "b4", acceptedAnswers: ["toMillis"] },
    ],
    explanation:
      "Instant.now()で現在のUTC時刻を取得し、処理前後の時間差をDuration.between()で計算できます。toMillis()はDurationをミリ秒に変換します。これはパフォーマンス計測によく使われるパターンです。toNanos()、toSeconds()、toMinutes()なども利用可能です。",
  },
  {
    type: "code_writing",
    id: "20-cw-3",
    description:
      "指定された年の各月の最終営業日（月曜〜金曜）を一覧表示するプログラムを書いてください。2024年を対象とし、TemporalAdjustersを活用してください。出力形式は「1月: 2024-01-31」のようにしてください。",
    starterCode: `import java.time.*;
import java.time.temporal.TemporalAdjusters;

public class LastBusinessDay {
    public static void main(String[] args) {
        int year = 2024;
        // ここにコードを書いてください

    }
}`,
    keywords: ["TemporalAdjusters", "lastDayOfMonth", "DayOfWeek", "with", "minusDays"],
    sampleAnswer: `import java.time.*;
import java.time.temporal.TemporalAdjusters;

public class LastBusinessDay {
    public static void main(String[] args) {
        int year = 2024;
        for (int month = 1; month <= 12; month++) {
            LocalDate lastDay = LocalDate.of(year, month, 1)
                .with(TemporalAdjusters.lastDayOfMonth());
            while (lastDay.getDayOfWeek() == DayOfWeek.SATURDAY
                || lastDay.getDayOfWeek() == DayOfWeek.SUNDAY) {
                lastDay = lastDay.minusDays(1);
            }
            System.out.println(month + "月: " + lastDay);
        }
    }
}`,
    explanation:
      "TemporalAdjusters.lastDayOfMonth()で月末日を取得し、土日であれば前の平日まで日付を戻します。getDayOfWeek()はDayOfWeek列挙型（MONDAY〜SUNDAY）を返します。TemporalAdjusters.previousOrSame(DayOfWeek.FRIDAY)を使う方法もありますが、月末が土日の場合は金曜に戻る動作になります。",
  },
  {
    type: "code_writing",
    id: "20-cw-4",
    description:
      "夏時間（DST）の変わり目を検出するプログラムを書いてください。2024年のアメリカ東部時間（America/New_York）で、3月の第2日曜日（DST開始）の前後1時間の時刻変化を表示してください。02:00が存在しないことを確認するコードも含めてください。",
    starterCode: `import java.time.*;
import java.time.format.DateTimeFormatter;
import java.time.temporal.TemporalAdjusters;

public class DSTDetector {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    keywords: ["ZonedDateTime", "ZoneId", "withZoneSameInstant", "plusHours"],
    sampleAnswer: `import java.time.*;
import java.time.format.DateTimeFormatter;
import java.time.temporal.TemporalAdjusters;

public class DSTDetector {
    public static void main(String[] args) {
        ZoneId eastern = ZoneId.of("America/New_York");
        // 2024年3月の第2日曜日を求める
        LocalDate marchFirst = LocalDate.of(2024, 3, 1);
        LocalDate dstStart = marchFirst.with(TemporalAdjusters.dayOfWeekInMonth(2, DayOfWeek.SUNDAY));
        System.out.println("DST開始日: " + dstStart);

        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm z (VV)");

        // 01:00 → 01:30 → 02:00(存在しない) → 03:00
        for (int hour = 0; hour <= 4; hour++) {
            ZonedDateTime zdt = ZonedDateTime.of(dstStart, LocalTime.of(hour, 0), eastern);
            System.out.println(zdt.format(fmt));
        }

        // 02:00を指定すると自動的に03:00に調整される
        ZonedDateTime gap = ZonedDateTime.of(dstStart, LocalTime.of(2, 30), eastern);
        System.out.println("02:30を指定した結果: " + gap.format(fmt));
    }
}`,
    explanation:
      "アメリカ東部時間では3月の第2日曜日の02:00にDSTが開始し、時計が03:00に進みます。02:00〜02:59は存在しないギャップとなります。ZonedDateTimeでギャップ時間を指定すると、自動的にDST適用後の時刻に調整されます。dayOfWeekInMonth(2, DayOfWeek.SUNDAY)で第2日曜日を取得できます。",
  },
  {
    type: "code_writing",
    id: "20-cw-5",
    description:
      "java.time.format.DateTimeFormatterBuilderを使って、複数の日付形式（yyyy-MM-dd、yyyy/MM/dd、yyyyMMdd）を受け入れることができるパーサーを作成してください。各形式の文字列をパースして結果を表示するプログラムを書いてください。",
    starterCode: `import java.time.*;
import java.time.format.*;

public class FlexibleDateParser {
    public static void main(String[] args) {
        String[] dateStrings = {"2024-03-15", "2024/03/15", "20240315"};
        // ここにコードを書いてください

    }
}`,
    keywords: ["DateTimeFormatterBuilder", "appendOptional", "ofPattern", "parseBest"],
    sampleAnswer: `import java.time.*;
import java.time.format.*;

public class FlexibleDateParser {
    public static void main(String[] args) {
        String[] dateStrings = {"2024-03-15", "2024/03/15", "20240315"};

        DateTimeFormatter formatter = new DateTimeFormatterBuilder()
            .appendOptional(DateTimeFormatter.ofPattern("yyyy-MM-dd"))
            .appendOptional(DateTimeFormatter.ofPattern("yyyy/MM/dd"))
            .appendOptional(DateTimeFormatter.ofPattern("yyyyMMdd"))
            .toFormatter();

        for (String dateStr : dateStrings) {
            LocalDate date = LocalDate.parse(dateStr, formatter);
            System.out.println(dateStr + " -> " + date);
        }
    }
}`,
    explanation:
      "DateTimeFormatterBuilderは柔軟な日時フォーマッターを構築するためのビルダークラスです。appendOptional()で複数のパターンを試行させることができます。最初にマッチしたパターンで解析されます。他にもappendValue()、appendText()、appendLiteral()など細かい制御が可能です。実務では様々な形式の日付文字列を処理する必要があるため、このテクニックは重要です。",
  },
];
