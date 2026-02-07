import { Chapter } from "@/types/lesson";

export const chapter20: Chapter = {
  id: 20,
  title: "日付・時刻API",
  phase: 3,
  description: "java.timeパッケージによるモダンな日付・時刻処理",
  sections: [
    {
      id: "20-1",
      title: "java.timeパッケージ概要",
      content: `## java.timeパッケージ概要

Java 8で導入された\`java.time\`パッケージは、従来の\`java.util.Date\`や\`java.util.Calendar\`の問題点を解決するために設計された日付・時刻APIです。
イミュータブル（不変）でスレッドセーフ、そして直感的なAPIを提供します。

### 従来のAPIの問題点

\`\`\`java
import java.util.Date;
import java.util.Calendar;

public class OldDateProblem {
    public static void main(String[] args) {
        // 問題1: Dateはミュータブル（可変）でスレッドセーフでない
        Date date = new Date();
        date.setTime(0); // 変更可能 → 意図しない変更のリスク

        // 問題2: 月が0始まり（1月 = 0）
        Calendar cal = Calendar.getInstance();
        cal.set(2024, 0, 15); // 0 = 1月（直感的でない）

        // 問題3: SimpleDateFormatがスレッドセーフでない
        // 問題4: 日付と時刻の区別がない（Dateは日時を一体で扱う）
    }
}
\`\`\`

### java.timeパッケージの主要クラス

| クラス | 説明 | 例 |
|:---|:---|:---|
| \`LocalDate\` | 日付のみ（タイムゾーンなし） | 2024-03-15 |
| \`LocalTime\` | 時刻のみ（タイムゾーンなし） | 14:30:00 |
| \`LocalDateTime\` | 日付と時刻（タイムゾーンなし） | 2024-03-15T14:30:00 |
| \`ZonedDateTime\` | タイムゾーン付き日付時刻 | 2024-03-15T14:30:00+09:00[Asia/Tokyo] |
| \`Instant\` | エポック秒からの経過時間 | 2024-03-15T05:30:00Z |
| \`Duration\` | 時間ベースの時間量 | PT2H30M（2時間30分） |
| \`Period\` | 日付ベースの時間量 | P1Y2M3D（1年2ヶ月3日） |

### 基本的な特徴

\`\`\`java
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;

public class JavaTimeBasic {
    public static void main(String[] args) {
        // 特徴1: イミュータブル（不変）
        LocalDate date = LocalDate.of(2024, 3, 15);
        LocalDate nextDay = date.plusDays(1); // 新しいオブジェクトが返される
        System.out.println(date);    // 2024-03-15（変更されない）
        System.out.println(nextDay); // 2024-03-16

        // 特徴2: ファクトリメソッドで生成（コンストラクタは使わない）
        LocalDate today = LocalDate.now();
        LocalTime time = LocalTime.of(14, 30, 0);
        LocalDateTime dateTime = LocalDateTime.of(date, time);

        // 特徴3: 月は1始まり（直感的）
        LocalDate jan = LocalDate.of(2024, 1, 15); // 1 = 1月
        System.out.println(jan); // 2024-01-15

        // 特徴4: 無効な日付はDateTimeExceptionがスローされる
        // LocalDate.of(2024, 2, 30); // DateTimeException!
    }
}
\`\`\`

### java.timeのサブパッケージ

| パッケージ | 説明 |
|:---|:---|
| \`java.time\` | 主要クラス（LocalDate, LocalTime等） |
| \`java.time.format\` | フォーマットとパース（DateTimeFormatter） |
| \`java.time.temporal\` | 時間フィールドとユニット（ChronoField, ChronoUnit） |
| \`java.time.zone\` | タイムゾーンのルール |
| \`java.time.chrono\` | 代替暦システム（和暦など） |

試験ではイミュータブルであること（操作結果は新しいオブジェクトが返される）と、コンストラクタではなくファクトリメソッドを使う点が頻繁に問われます。`,
    },
    {
      id: "20-2",
      title: "LocalDate/LocalTime/LocalDateTime",
      content: `## LocalDate/LocalTime/LocalDateTime

これら3つのクラスはタイムゾーン情報を持たないローカルな日付・時刻を表現します。
すべてイミュータブルであり、\`new\`ではなくファクトリメソッドで生成します。

### LocalDate - 日付のみ

\`\`\`java
import java.time.LocalDate;
import java.time.Month;
import java.time.DayOfWeek;

public class LocalDateDemo {
    public static void main(String[] args) {
        // 生成方法
        LocalDate today = LocalDate.now();
        LocalDate date1 = LocalDate.of(2024, 3, 15);
        LocalDate date2 = LocalDate.of(2024, Month.MARCH, 15);
        LocalDate date3 = LocalDate.parse("2024-03-15");

        // 情報の取得
        System.out.println("年: " + date1.getYear());           // 2024
        System.out.println("月: " + date1.getMonth());          // MARCH
        System.out.println("月(数値): " + date1.getMonthValue()); // 3
        System.out.println("日: " + date1.getDayOfMonth());     // 15
        System.out.println("曜日: " + date1.getDayOfWeek());    // FRIDAY
        System.out.println("年間通算日: " + date1.getDayOfYear()); // 75
        System.out.println("うるう年: " + date1.isLeapYear());  // true

        // 日付の操作（イミュータブル：常に新しいオブジェクトを返す）
        LocalDate tomorrow = today.plusDays(1);
        LocalDate nextWeek = today.plusWeeks(1);
        LocalDate nextMonth = today.plusMonths(1);
        LocalDate nextYear = today.plusYears(1);
        LocalDate yesterday = today.minusDays(1);

        // withメソッドによる特定フィールドの変更
        LocalDate changed = date1.withMonth(6).withDayOfMonth(1);
        System.out.println(changed); // 2024-06-01
    }
}
\`\`\`

### LocalTime - 時刻のみ

\`\`\`java
import java.time.LocalTime;

public class LocalTimeDemo {
    public static void main(String[] args) {
        // 生成方法
        LocalTime now = LocalTime.now();
        LocalTime time1 = LocalTime.of(14, 30);           // 14:30
        LocalTime time2 = LocalTime.of(14, 30, 45);       // 14:30:45
        LocalTime time3 = LocalTime.of(14, 30, 45, 500000000); // 14:30:45.5（ナノ秒）
        LocalTime time4 = LocalTime.parse("14:30:45");

        // 情報の取得
        System.out.println("時: " + time2.getHour());     // 14
        System.out.println("分: " + time2.getMinute());   // 30
        System.out.println("秒: " + time2.getSecond());   // 45
        System.out.println("ナノ秒: " + time2.getNano()); // 0

        // 時刻の操作
        LocalTime later = time1.plusHours(2);       // 16:30
        LocalTime earlier = time1.minusMinutes(15); // 14:15

        // 深夜をまたぐ場合
        LocalTime midnight = LocalTime.of(23, 30).plusHours(2);
        System.out.println(midnight); // 01:30（翌日の概念はない）

        // 定数
        System.out.println(LocalTime.MIN);      // 00:00
        System.out.println(LocalTime.MAX);      // 23:59:59.999999999
        System.out.println(LocalTime.MIDNIGHT); // 00:00
        System.out.println(LocalTime.NOON);     // 12:00
    }
}
\`\`\`

### LocalDateTime - 日付と時刻

\`\`\`java
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;
import java.time.Month;

public class LocalDateTimeDemo {
    public static void main(String[] args) {
        // 生成方法
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime dt1 = LocalDateTime.of(2024, 3, 15, 14, 30);
        LocalDateTime dt2 = LocalDateTime.of(2024, Month.MARCH, 15, 14, 30, 45);
        LocalDateTime dt3 = LocalDateTime.parse("2024-03-15T14:30:45");

        // LocalDateとLocalTimeから合成
        LocalDate date = LocalDate.of(2024, 3, 15);
        LocalTime time = LocalTime.of(14, 30);
        LocalDateTime dt4 = LocalDateTime.of(date, time);
        LocalDateTime dt5 = date.atTime(time);
        LocalDateTime dt6 = date.atTime(14, 30);
        LocalDateTime dt7 = time.atDate(date);

        // 日付・時刻の取得
        LocalDate datePart = dt1.toLocalDate();
        LocalTime timePart = dt1.toLocalTime();

        // 操作
        LocalDateTime modified = dt1
            .plusDays(3)
            .minusHours(2)
            .withMinute(0);
        System.out.println(modified);
    }
}
\`\`\`

### 日付の比較

\`\`\`java
import java.time.LocalDate;
import java.time.LocalDateTime;

public class DateComparisonDemo {
    public static void main(String[] args) {
        LocalDate date1 = LocalDate.of(2024, 3, 15);
        LocalDate date2 = LocalDate.of(2024, 6, 20);

        // 前後の比較
        System.out.println(date1.isBefore(date2)); // true
        System.out.println(date1.isAfter(date2));  // false
        System.out.println(date1.isEqual(date1));  // true

        // compareToも使える
        System.out.println(date1.compareTo(date2)); // 負の値（date1 < date2）

        // equalsとisEqual
        // equals: 型も含めて厳密に比較
        // isEqual: 日付の値のみ比較
        LocalDate date3 = LocalDate.of(2024, 3, 15);
        System.out.println(date1.equals(date3));  // true
        System.out.println(date1.isEqual(date3)); // true
    }
}
\`\`\`

### TemporalAdjusters - 日付の高度な調整

\`\`\`java
import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;

public class TemporalAdjustersDemo {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2024, 3, 15); // 金曜日

        // 月の最初の日
        LocalDate firstDay = date.with(TemporalAdjusters.firstDayOfMonth());
        System.out.println(firstDay); // 2024-03-01

        // 月の最後の日
        LocalDate lastDay = date.with(TemporalAdjusters.lastDayOfMonth());
        System.out.println(lastDay); // 2024-03-31

        // 次の月曜日
        LocalDate nextMonday = date.with(TemporalAdjusters.next(DayOfWeek.MONDAY));
        System.out.println(nextMonday); // 2024-03-18

        // 同じ週または次の月曜日
        LocalDate nextOrSameMonday = date.with(
            TemporalAdjusters.nextOrSame(DayOfWeek.MONDAY));

        // 月の第3金曜日
        LocalDate thirdFriday = date.with(
            TemporalAdjusters.dayOfWeekInMonth(3, DayOfWeek.FRIDAY));
        System.out.println(thirdFriday); // 2024-03-15
    }
}
\`\`\`

試験では\`LocalDate\`/\`LocalTime\`/\`LocalDateTime\`の生成方法（\`new\`が使えないこと）、イミュータブルな操作の戻り値、および\`LocalTime\`の日またぎ処理に関する問題が出題されます。`,
    },
    {
      id: "20-3",
      title: "ZonedDateTimeとタイムゾーン",
      content: `## ZonedDateTimeとタイムゾーン

グローバルなアプリケーションではタイムゾーンの扱いが不可欠です。
\`ZonedDateTime\`はタイムゾーン情報を含む日付・時刻を表現し、\`Instant\`はUTCベースの瞬間を表します。

### ZoneId - タイムゾーンの識別

\`\`\`java
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.Set;

public class ZoneIdDemo {
    public static void main(String[] args) {
        // 利用可能なタイムゾーンの一覧
        Set<String> zones = ZoneId.getAvailableZoneIds();
        System.out.println("タイムゾーン数: " + zones.size());

        // タイムゾーンの生成
        ZoneId tokyo = ZoneId.of("Asia/Tokyo");
        ZoneId utc = ZoneId.of("UTC");
        ZoneId newYork = ZoneId.of("America/New_York");
        ZoneId systemDefault = ZoneId.systemDefault();

        System.out.println("東京: " + tokyo);         // Asia/Tokyo
        System.out.println("システム: " + systemDefault);

        // ZoneOffset: UTC からのオフセット
        ZoneOffset offset = ZoneOffset.of("+09:00");
        ZoneOffset offsetHours = ZoneOffset.ofHours(9);
        System.out.println(offset); // +09:00
    }
}
\`\`\`

### ZonedDateTime - タイムゾーン付き日付時刻

\`\`\`java
import java.time.*;

public class ZonedDateTimeDemo {
    public static void main(String[] args) {
        // 生成方法
        ZonedDateTime now = ZonedDateTime.now();
        ZonedDateTime tokyoNow = ZonedDateTime.now(ZoneId.of("Asia/Tokyo"));

        ZonedDateTime zdt = ZonedDateTime.of(
            2024, 3, 15, 14, 30, 0, 0,
            ZoneId.of("Asia/Tokyo")
        );
        System.out.println(zdt);
        // 2024-03-15T14:30+09:00[Asia/Tokyo]

        // LocalDateTimeからの変換
        LocalDateTime ldt = LocalDateTime.of(2024, 3, 15, 14, 30);
        ZonedDateTime fromLocal = ldt.atZone(ZoneId.of("Asia/Tokyo"));

        // タイムゾーンの変換
        ZonedDateTime nyTime = zdt.withZoneSameInstant(
            ZoneId.of("America/New_York"));
        System.out.println("東京: " + zdt);     // 14:30 +09:00
        System.out.println("NY: " + nyTime);    // 01:30 -04:00（同じ瞬間）

        // withZoneSameLocal: ローカル時刻を維持してゾーンだけ変更
        ZonedDateTime sameLocal = zdt.withZoneSameLocal(
            ZoneId.of("America/New_York"));
        System.out.println("同じ時刻: " + sameLocal); // 14:30 -04:00（異なる瞬間）
    }
}
\`\`\`

### Instant - 瞬間の表現

\`Instant\`はエポック（1970-01-01T00:00:00Z）からの経過時間を表す、タイムライン上の一点です。

\`\`\`java
import java.time.*;

public class InstantDemo {
    public static void main(String[] args) {
        // 現在の瞬間
        Instant now = Instant.now();
        System.out.println(now); // 2024-03-15T05:30:00.123456Z（UTC表記）

        // エポック秒から生成
        Instant epoch = Instant.ofEpochSecond(0);
        System.out.println(epoch); // 1970-01-01T00:00:00Z

        Instant specific = Instant.ofEpochSecond(1710480600);

        // ZonedDateTimeとの変換
        ZonedDateTime zdt = now.atZone(ZoneId.of("Asia/Tokyo"));
        Instant backToInstant = zdt.toInstant();

        // Instantは人間が読みやすい日付情報を持たない
        // now.getYear() のようなメソッドはない
        // → ZonedDateTimeに変換してから取得する

        // Instantの比較
        Instant i1 = Instant.now();
        Instant i2 = i1.plusSeconds(10);
        System.out.println(i1.isBefore(i2)); // true

        // Instantのエポック秒/ミリ秒を取得
        long epochSecond = now.getEpochSecond();
        long epochMilli = now.toEpochMilli();
    }
}
\`\`\`

### OffsetDateTime

\`OffsetDateTime\`はUTCからのオフセットを持つ日付時刻です。
\`ZonedDateTime\`とは異なり、夏時間のルール情報を持ちません。

\`\`\`java
import java.time.*;

public class OffsetDateTimeDemo {
    public static void main(String[] args) {
        // OffsetDateTime: オフセットのみ（タイムゾーンルールなし）
        OffsetDateTime odt = OffsetDateTime.of(
            2024, 3, 15, 14, 30, 0, 0,
            ZoneOffset.ofHours(9)
        );
        System.out.println(odt); // 2024-03-15T14:30+09:00

        // ZonedDateTime → OffsetDateTime
        ZonedDateTime zdt = ZonedDateTime.now(ZoneId.of("Asia/Tokyo"));
        OffsetDateTime fromZdt = zdt.toOffsetDateTime();

        // データベースにはOffsetDateTimeが推奨される
        // （タイムゾーンルールの変更に影響されないため）
    }
}
\`\`\`

### 夏時間（DST）の取り扱い

\`\`\`java
import java.time.*;

public class DSTDemo {
    public static void main(String[] args) {
        ZoneId nyZone = ZoneId.of("America/New_York");

        // 2024年3月10日 02:00 に夏時間開始（時計を1時間進める）
        // 02:00 → 03:00 にスキップされる
        LocalDateTime beforeDST = LocalDateTime.of(2024, 3, 10, 1, 30);
        ZonedDateTime zdt1 = beforeDST.atZone(nyZone);
        System.out.println(zdt1); // 01:30-05:00

        // 存在しない時刻（02:30）を指定した場合、自動調整される
        LocalDateTime duringGap = LocalDateTime.of(2024, 3, 10, 2, 30);
        ZonedDateTime zdt2 = duringGap.atZone(nyZone);
        System.out.println(zdt2); // 03:30-04:00（1時間進められる）

        // 2024年11月3日 02:00 に夏時間終了（時計を1時間戻す）
        // 01:00-01:59 が2回発生する
        LocalDateTime duringOverlap = LocalDateTime.of(2024, 11, 3, 1, 30);
        ZonedDateTime zdt3 = duringOverlap.atZone(nyZone);
        System.out.println(zdt3); // デフォルトでは夏時間のオフセットが採用される
    }
}
\`\`\`

試験では\`withZoneSameInstant\`と\`withZoneSameLocal\`の違い、\`Instant\`と\`ZonedDateTime\`の関係、および夏時間のギャップ/オーバーラップ時の挙動が重要なポイントです。`,
    },
    {
      id: "20-4",
      title: "DurationとPeriod",
      content: `## DurationとPeriod

時間の量を表現するクラスとして、時間ベースの\`Duration\`と日付ベースの\`Period\`があります。
この2つは用途が明確に異なるため、正しく使い分ける必要があります。

### Duration - 時間ベースの時間量

\`Duration\`は秒とナノ秒で表される時間量です。時間、分、秒の計算に使います。

\`\`\`java
import java.time.Duration;
import java.time.LocalTime;
import java.time.LocalDateTime;
import java.time.Instant;

public class DurationDemo {
    public static void main(String[] args) {
        // 生成方法
        Duration d1 = Duration.ofHours(2);           // PT2H
        Duration d2 = Duration.ofMinutes(90);        // PT1H30M
        Duration d3 = Duration.ofSeconds(3600);      // PT1H
        Duration d4 = Duration.ofMillis(1500);       // PT1.5S
        Duration d5 = Duration.ofDays(1);            // PT24H

        // 文字列から生成（ISO 8601形式）
        Duration d6 = Duration.parse("PT2H30M");     // 2時間30分

        // 2つの時刻間のDuration
        LocalTime start = LocalTime.of(9, 0);
        LocalTime end = LocalTime.of(17, 30);
        Duration workTime = Duration.between(start, end);
        System.out.println(workTime); // PT8H30M

        // Instant間のDuration
        Instant i1 = Instant.now();
        Instant i2 = i1.plusSeconds(3661);
        Duration elapsed = Duration.between(i1, i2);
        System.out.println(elapsed); // PT1H1M1S

        // 各単位の取得
        System.out.println("時間: " + workTime.toHours());     // 8
        System.out.println("分: " + workTime.toMinutes());     // 510
        System.out.println("秒: " + workTime.getSeconds());    // 30600
        System.out.println("分部分: " + workTime.toMinutesPart()); // 30
    }
}
\`\`\`

### DurationのLocalDateへの適用制限

\`\`\`java
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;

public class DurationRestrictionDemo {
    public static void main(String[] args) {
        Duration twoHours = Duration.ofHours(2);

        // LocalTimeに加算：OK
        LocalTime time = LocalTime.of(10, 0);
        LocalTime later = time.plus(twoHours);
        System.out.println(later); // 12:00

        // LocalDateTimeに加算：OK
        LocalDateTime dt = LocalDateTime.of(2024, 3, 15, 10, 0);
        LocalDateTime dtLater = dt.plus(twoHours);
        System.out.println(dtLater); // 2024-03-15T12:00

        // LocalDateに加算：UnsupportedTemporalTypeException！
        // LocalDate date = LocalDate.of(2024, 3, 15);
        // date.plus(twoHours); // 例外！日付に時間は加算できない
    }
}
\`\`\`

### Period - 日付ベースの時間量

\`Period\`は年・月・日で表される時間量です。日付の計算に使います。

\`\`\`java
import java.time.LocalDate;
import java.time.Period;

public class PeriodDemo {
    public static void main(String[] args) {
        // 生成方法
        Period p1 = Period.ofDays(10);              // P10D
        Period p2 = Period.ofWeeks(2);              // P14D
        Period p3 = Period.ofMonths(3);             // P3M
        Period p4 = Period.ofYears(1);              // P1Y
        Period p5 = Period.of(1, 2, 3);             // P1Y2M3D

        // 文字列から生成（ISO 8601形式）
        Period p6 = Period.parse("P1Y6M");          // 1年6ヶ月

        // 2つの日付間のPeriod
        LocalDate start = LocalDate.of(2024, 1, 1);
        LocalDate end = LocalDate.of(2025, 3, 15);
        Period between = Period.between(start, end);
        System.out.println(between); // P1Y2M14D

        // 各単位の取得
        System.out.println("年: " + between.getYears());   // 1
        System.out.println("月: " + between.getMonths());  // 2
        System.out.println("日: " + between.getDays());    // 14

        // 注意: getTotalMonths()はあるが、合計日数を直接取得するメソッドはない
        System.out.println("合計月数: " + between.toTotalMonths()); // 14
    }
}
\`\`\`

### PeriodのLocalTimeへの適用制限

\`\`\`java
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.Period;

public class PeriodRestrictionDemo {
    public static void main(String[] args) {
        Period oneMonth = Period.ofMonths(1);

        // LocalDateに加算：OK
        LocalDate date = LocalDate.of(2024, 1, 31);
        LocalDate nextMonth = date.plus(oneMonth);
        System.out.println(nextMonth); // 2024-02-29（うるう年のため）

        // LocalTimeに加算：UnsupportedTemporalTypeException！
        // LocalTime time = LocalTime.of(10, 0);
        // time.plus(oneMonth); // 例外！時刻に月は加算できない
    }
}
\`\`\`

### ChronoUnit - 時間単位による計算

\`ChronoUnit\`は\`Duration\`や\`Period\`の代替として、2つの時間的オブジェクト間の差を求めるのに使えます。

\`\`\`java
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

public class ChronoUnitDemo {
    public static void main(String[] args) {
        LocalDate start = LocalDate.of(2024, 1, 1);
        LocalDate end = LocalDate.of(2024, 12, 31);

        // 2つの日付間の日数
        long days = ChronoUnit.DAYS.between(start, end);
        System.out.println("日数: " + days); // 365

        // 月数
        long months = ChronoUnit.MONTHS.between(start, end);
        System.out.println("月数: " + months); // 11

        // 年数
        long years = ChronoUnit.YEARS.between(start, end);
        System.out.println("年数: " + years); // 0

        // LocalDateTimeの場合は時間単位も使える
        LocalDateTime dt1 = LocalDateTime.of(2024, 3, 15, 9, 0);
        LocalDateTime dt2 = LocalDateTime.of(2024, 3, 15, 17, 30);
        long hours = ChronoUnit.HOURS.between(dt1, dt2);
        System.out.println("時間: " + hours); // 8
    }
}
\`\`\`

試験では\`Duration\`を\`LocalDate\`に適用した場合の例外、\`Period\`を\`LocalTime\`に適用した場合の例外、および\`Period.between()\`の結果の解釈（各フィールドの意味）が頻出です。`,
    },
    {
      id: "20-5",
      title: "日付・時刻のフォーマット",
      content: `## 日付・時刻のフォーマット

\`DateTimeFormatter\`クラスを使って、日付・時刻オブジェクトを文字列に変換（フォーマット）したり、文字列から日付・時刻オブジェクトを生成（パース）したりできます。

### 定義済みフォーマッタ

\`\`\`java
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class PredefinedFormatterDemo {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2024, 3, 15);
        LocalDateTime dateTime = LocalDateTime.of(2024, 3, 15, 14, 30, 45);

        // ISO形式（デフォルト）
        System.out.println(date.format(DateTimeFormatter.ISO_LOCAL_DATE));
        // 2024-03-15

        System.out.println(dateTime.format(DateTimeFormatter.ISO_LOCAL_DATE_TIME));
        // 2024-03-15T14:30:45

        // BASIC_ISO_DATE
        System.out.println(date.format(DateTimeFormatter.BASIC_ISO_DATE));
        // 20240315
    }
}
\`\`\`

### ofPatternによるカスタムフォーマット

\`\`\`java
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class CustomFormatterDemo {
    public static void main(String[] args) {
        LocalDateTime dt = LocalDateTime.of(2024, 3, 15, 14, 30, 45);

        // よく使うパターン
        DateTimeFormatter f1 = DateTimeFormatter.ofPattern("yyyy/MM/dd");
        System.out.println(dt.format(f1)); // 2024/03/15

        DateTimeFormatter f2 = DateTimeFormatter.ofPattern("yyyy年MM月dd日 HH時mm分ss秒");
        System.out.println(dt.format(f2)); // 2024年03月15日 14時30分45秒

        DateTimeFormatter f3 = DateTimeFormatter.ofPattern("yy-M-d H:m");
        System.out.println(dt.format(f3)); // 24-3-15 14:30

        DateTimeFormatter f4 = DateTimeFormatter.ofPattern("yyyy/MM/dd(E)");
        System.out.println(dt.format(f4)); // 2024/03/15(金)
    }
}
\`\`\`

### パターン文字の一覧

| パターン | 意味 | 例 |
|:---|:---|:---|
| \`yyyy\` | 4桁の年 | 2024 |
| \`yy\` | 2桁の年 | 24 |
| \`MM\` | 2桁の月 | 03 |
| \`M\` | 月（ゼロ埋めなし） | 3 |
| \`dd\` | 2桁の日 | 15 |
| \`d\` | 日（ゼロ埋めなし） | 15 |
| \`HH\` | 24時間制の時 | 14 |
| \`hh\` | 12時間制の時 | 02 |
| \`mm\` | 分 | 30 |
| \`ss\` | 秒 | 45 |
| \`E\` | 曜日 | 金 |
| \`a\` | AM/PM | 午後 |

### パース（文字列からの変換）

\`\`\`java
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;

public class ParseDemo {
    public static void main(String[] args) {
        // ISO形式のパース
        LocalDate date1 = LocalDate.parse("2024-03-15");
        System.out.println(date1); // 2024-03-15

        LocalDateTime dt1 = LocalDateTime.parse("2024-03-15T14:30:45");
        System.out.println(dt1); // 2024-03-15T14:30:45

        // カスタムフォーマットのパース
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy/MM/dd");
        LocalDate date2 = LocalDate.parse("2024/03/15", formatter);
        System.out.println(date2); // 2024-03-15

        DateTimeFormatter dtFormatter =
            DateTimeFormatter.ofPattern("yyyy年MM月dd日 HH時mm分");
        LocalDateTime dt2 = LocalDateTime.parse("2024年03月15日 14時30分", dtFormatter);
        System.out.println(dt2); // 2024-03-15T14:30

        // パース失敗時はDateTimeParseException
        try {
            LocalDate.parse("2024/03/15"); // フォーマット不一致
        } catch (DateTimeParseException e) {
            System.out.println("パースエラー: " + e.getMessage());
        }
    }
}
\`\`\`

### formatとparseの双方向変換

\`\`\`java
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class FormatParseDemo {
    public static void main(String[] args) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy/MM/dd");

        // オブジェクト → 文字列（format）
        LocalDate date = LocalDate.of(2024, 3, 15);
        String str = date.format(formatter);
        // または: formatter.format(date) でも同じ
        System.out.println(str); // 2024/03/15

        // 文字列 → オブジェクト（parse）
        LocalDate parsed = LocalDate.parse("2024/03/15", formatter);
        // または: formatter.parse("2024/03/15") → TemporalAccessor
        System.out.println(parsed); // 2024-03-15

        // 型が合わない場合の注意
        // LocalDate には時刻情報がないので、HH:mm を含むフォーマッタでformat すると例外
        // DateTimeFormatter withTime = DateTimeFormatter.ofPattern("yyyy/MM/dd HH:mm");
        // date.format(withTime); // UnsupportedTemporalTypeException!
    }
}
\`\`\`

### ロケール対応

\`\`\`java
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.FormatStyle;
import java.util.Locale;

public class LocaleFormatterDemo {
    public static void main(String[] args) {
        LocalDateTime dt = LocalDateTime.of(2024, 3, 15, 14, 30);

        // ロケールに応じたフォーマット
        DateTimeFormatter jpFormatter = DateTimeFormatter
            .ofLocalizedDateTime(FormatStyle.MEDIUM)
            .withLocale(Locale.JAPAN);
        System.out.println(dt.format(jpFormatter));

        DateTimeFormatter usFormatter = DateTimeFormatter
            .ofLocalizedDateTime(FormatStyle.MEDIUM)
            .withLocale(Locale.US);
        System.out.println(dt.format(usFormatter));

        // FormatStyle の種類
        // FULL:   2024年3月15日金曜日 14時30分00秒 JST
        // LONG:   2024年3月15日 14:30:00 JST
        // MEDIUM: 2024/03/15 14:30:00
        // SHORT:  2024/03/15 14:30

        // ofLocalizedDate / ofLocalizedTime で日付のみ・時刻のみも可能
        DateTimeFormatter dateOnly = DateTimeFormatter
            .ofLocalizedDate(FormatStyle.FULL)
            .withLocale(Locale.JAPAN);
        System.out.println(dt.format(dateOnly));
    }
}
\`\`\`

試験では\`ofPattern\`のパターン文字（特に大文字\`M\`と小文字\`m\`の違い）、パース時のフォーマット不一致による例外、および\`LocalDate\`に時刻関連のフォーマットを適用した場合のエラーが頻出です。`,
    },
  ],
};
