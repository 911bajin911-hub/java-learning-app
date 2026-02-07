import { Chapter } from "@/types/lesson";

export const chapter14: Chapter = {
  id: 14,
  title: "ラッパークラスとAutoboxing",
  phase: 2,
  description: "Integer, Double等のラッパークラスとオートボクシング・アンボクシングの仕組み",
  sections: [
    {
      id: "14-1",
      title: "ラッパークラスとは",
      content: `## ラッパークラスとは

Javaにはプリミティブ型（\`int\`, \`double\`, \`boolean\` など）と参照型（オブジェクト型）の2種類の型があります。
ラッパークラスは、プリミティブ型の値をオブジェクトとして扱うためのクラスです。

### なぜラッパークラスが必要なのか

プリミティブ型はオブジェクトではないため、以下のような場面で直接使うことができません。

- **コレクション（List, Set, Map）にはオブジェクトしか格納できない**
- **ジェネリクスの型パラメータにプリミティブ型は使えない**
- **null を代入できない（プリミティブ型には null の概念がない）**

\`\`\`java
// プリミティブ型はジェネリクスに使えない
// List<int> list = new ArrayList<>();  // コンパイルエラー

// ラッパークラスを使えばOK
List<Integer> list = new ArrayList<>();
list.add(42);

// プリミティブ型にはnullを代入できない
// int x = null;  // コンパイルエラー

// ラッパークラスならnullを代入可能
Integer x = null;  // OK
\`\`\`

### プリミティブ型とラッパークラスの対応表

| プリミティブ型 | ラッパークラス | 値のサイズ |
|:---|:---|:---|
| \`byte\` | \`Byte\` | 8ビット |
| \`short\` | \`Short\` | 16ビット |
| \`int\` | \`Integer\` | 32ビット |
| \`long\` | \`Long\` | 64ビット |
| \`float\` | \`Float\` | 32ビット |
| \`double\` | \`Double\` | 64ビット |
| \`char\` | \`Character\` | 16ビット |
| \`boolean\` | \`Boolean\` | - |

> **注意**: \`int\` → \`Integer\`、\`char\` → \`Character\` の2つだけ名前が異なります。他はプリミティブ型の頭文字を大文字にしたものがラッパークラス名です。これは試験で頻出のポイントです。

### ラッパークラスの基本的な使い方

\`\`\`java
// valueOf() でインスタンスを取得（推奨）
Integer num = Integer.valueOf(42);
Double d = Double.valueOf(3.14);
Boolean b = Boolean.valueOf(true);

// コンストラクタは Java 9 以降非推奨（@Deprecated）
// Integer num = new Integer(42);  // 非推奨

// プリミティブ値の取得
int primitiveInt = num.intValue();
double primitiveDouble = d.doubleValue();
boolean primitiveBoolean = b.booleanValue();
\`\`\`

ラッパークラスはすべて **不変（immutable）** です。一度作成されたオブジェクトの値は変更できません。
新しい値が必要な場合は、新しいオブジェクトが作成されます。`,
    },
    {
      id: "14-2",
      title: "主要なラッパークラス",
      content: `## 主要なラッパークラス

各ラッパークラスには、値の変換や定数の取得など、多くの便利な機能が備わっています。
ここでは特に重要な \`Integer\`, \`Double\`, \`Boolean\`, \`Character\` について詳しく見ていきます。

### Integer クラス

\`Integer\` はもっとも頻繁に使われるラッパークラスです。

\`\`\`java
// 文字列からintへの変換
int a = Integer.parseInt("123");       // 123（プリミティブ型を返す）
Integer b = Integer.valueOf("123");    // 123（Integerオブジェクトを返す）

// 進数変換
int bin = Integer.parseInt("1010", 2);   // 10（2進数として解析）
int oct = Integer.parseInt("17", 8);     // 15（8進数として解析）
int hex = Integer.parseInt("FF", 16);    // 255（16進数として解析）

// 進数文字列への変換
String binStr = Integer.toBinaryString(10);  // "1010"
String octStr = Integer.toOctalString(15);   // "17"
String hexStr = Integer.toHexString(255);    // "ff"

// 定数
System.out.println(Integer.MAX_VALUE);  // 2147483647
System.out.println(Integer.MIN_VALUE);  // -2147483648
System.out.println(Integer.SIZE);       // 32（ビット数）
System.out.println(Integer.BYTES);      // 4（バイト数）
\`\`\`

### Double クラス

\`\`\`java
// 文字列からdoubleへの変換
double d1 = Double.parseDouble("3.14");    // 3.14
Double d2 = Double.valueOf("3.14");        // 3.14

// 特殊な値
System.out.println(Double.NaN);              // NaN（Not a Number）
System.out.println(Double.POSITIVE_INFINITY); // Infinity
System.out.println(Double.NEGATIVE_INFINITY); // -Infinity
System.out.println(Double.MAX_VALUE);         // 1.7976931348623157E308

// NaN の判定
double nanValue = Double.NaN;
System.out.println(nanValue == Double.NaN);       // false（NaN同士の == は常にfalse）
System.out.println(Double.isNaN(nanValue));       // true（正しい判定方法）
System.out.println(Double.isInfinite(1.0 / 0));   // true
\`\`\`

> **試験ポイント**: \`NaN == NaN\` は常に \`false\` を返します。NaN の判定には必ず \`Double.isNaN()\` を使います。

### Boolean クラス

\`\`\`java
// 文字列からの変換（大文字小文字を区別しない）
Boolean b1 = Boolean.valueOf("true");     // true
Boolean b2 = Boolean.valueOf("TRUE");     // true
Boolean b3 = Boolean.valueOf("True");     // true
Boolean b4 = Boolean.valueOf("yes");      // false（"true"以外はすべてfalse）
Boolean b5 = Boolean.valueOf(null);       // false（nullもfalse）

// parseBoolean も同様の動作
boolean b6 = Boolean.parseBoolean("true");  // true
boolean b7 = Boolean.parseBoolean("abc");   // false
\`\`\`

### Character クラス

\`\`\`java
// 文字の判定メソッド
System.out.println(Character.isDigit('5'));       // true
System.out.println(Character.isLetter('A'));      // true
System.out.println(Character.isLetterOrDigit('3')); // true
System.out.println(Character.isUpperCase('A'));   // true
System.out.println(Character.isLowerCase('a'));   // true
System.out.println(Character.isWhitespace(' ')); // true

// 文字の変換
System.out.println(Character.toUpperCase('a'));   // 'A'
System.out.println(Character.toLowerCase('A'));   // 'a'
\`\`\`

### 数値の変換メソッド（全ラッパー共通）

\`\`\`java
Integer num = Integer.valueOf(42);

// 他のプリミティブ型への変換
byte b = num.byteValue();
short s = num.shortValue();
int i = num.intValue();
long l = num.longValue();
float f = num.floatValue();
double d = num.doubleValue();

// toString（すべてのラッパークラスに存在）
String str = num.toString();  // "42"
\`\`\``,
    },
    {
      id: "14-3",
      title: "オートボクシングとアンボクシング",
      content: `## オートボクシングとアンボクシング

Java 5で導入されたオートボクシング（autoboxing）とアンボクシング（unboxing）は、
プリミティブ型とラッパークラスの間の変換をコンパイラが自動的に行う機能です。

### オートボクシング（Autoboxing）

プリミティブ型の値が自動的にラッパークラスのオブジェクトに変換されることをオートボクシングといいます。

\`\`\`java
// 明示的な変換（オートボクシング以前のやり方）
Integer num1 = Integer.valueOf(42);

// オートボクシング（コンパイラが自動的に Integer.valueOf(42) に変換）
Integer num2 = 42;

// コレクションへの追加でもオートボクシングが働く
List<Integer> list = new ArrayList<>();
list.add(10);   // int 10 が自動的に Integer.valueOf(10) に変換される
list.add(20);
list.add(30);
\`\`\`

### アンボクシング（Unboxing）

ラッパークラスのオブジェクトが自動的にプリミティブ型の値に変換されることをアンボクシングといいます。

\`\`\`java
Integer boxed = Integer.valueOf(42);

// 明示的な変換
int explicit = boxed.intValue();

// アンボクシング（コンパイラが自動的に boxed.intValue() に変換）
int unboxed = boxed;

// 算術演算でもアンボクシングが働く
Integer a = 10;
Integer b = 20;
int sum = a + b;  // a.intValue() + b.intValue() に変換される
\`\`\`

### オートボクシングとアンボクシングの組み合わせ

\`\`\`java
// 複合代入演算子でも自動変換が行われる
Integer count = 0;
count++;  // count = Integer.valueOf(count.intValue() + 1) に相当

// 条件式での利用
Boolean flag = true;
if (flag) {  // flag.booleanValue() に変換される
    System.out.println("true です");
}

// switch文でのアンボクシング
Integer value = 2;
switch (value) {  // value.intValue() に変換される
    case 1:
        System.out.println("one");
        break;
    case 2:
        System.out.println("two");
        break;
}
\`\`\`

### メソッドの引数と戻り値での自動変換

\`\`\`java
public class AutoboxingExample {
    // int を受け取るメソッドに Integer を渡せる（アンボクシング）
    public static int doubleValue(int n) {
        return n * 2;
    }

    // Integer を返すメソッドから int を返せる（オートボクシング）
    public static Integer createInteger(int n) {
        return n;  // int が自動的に Integer に変換される
    }

    public static void main(String[] args) {
        Integer num = 5;
        int result = doubleValue(num);  // Integer → int（アンボクシング）
        System.out.println(result);     // 10

        Integer obj = createInteger(42); // int → Integer（オートボクシング）
        System.out.println(obj);         // 42
    }
}
\`\`\`

### メソッドオーバーロードとの関係

オートボクシングとメソッドオーバーロードが組み合わさると、呼び出されるメソッドの優先順位に注意が必要です。

\`\`\`java
public class OverloadExample {
    public static void method(int n) {
        System.out.println("int: " + n);
    }

    public static void method(Integer n) {
        System.out.println("Integer: " + n);
    }

    public static void method(long n) {
        System.out.println("long: " + n);
    }

    public static void main(String[] args) {
        method(42);  // "int: 42"（完全一致が最優先）
        // 優先順位: 完全一致 > 暗黙の型拡張 > オートボクシング > 可変長引数
    }
}
\`\`\`

> **試験ポイント**: メソッド呼び出しの優先順位は「完全一致 → 暗黙の型拡張（widening） → オートボクシング → 可変長引数」の順です。`,
    },
    {
      id: "14-4",
      title: "ラッパークラスの便利メソッド",
      content: `## ラッパークラスの便利メソッド

ラッパークラスには、値の解析・変換・比較など、実務でも試験でも重要なメソッドが数多く用意されています。

### parseXxx() と valueOf() の違い

この2つのメソッドの違いは試験で頻出です。

\`\`\`java
// parseXxx() → プリミティブ型を返す
int i = Integer.parseInt("42");        // int
double d = Double.parseDouble("3.14"); // double
long l = Long.parseLong("100");        // long
boolean b = Boolean.parseBoolean("true"); // boolean

// valueOf() → ラッパークラスのオブジェクトを返す
Integer iObj = Integer.valueOf("42");    // Integer
Double dObj = Double.valueOf("3.14");    // Double
Long lObj = Long.valueOf("100");         // Long
Boolean bObj = Boolean.valueOf("true");  // Boolean
\`\`\`

> **注意**: \`Character\` クラスには \`parseChar()\` メソッドは存在しません。

### 文字列変換に関するメソッド

\`\`\`java
// toString() - オブジェクトを文字列に変換
Integer num = 42;
String s1 = num.toString();              // "42"

// static toString() - プリミティブ値を文字列に変換
String s2 = Integer.toString(42);        // "42"
String s3 = Integer.toString(255, 16);   // "ff"（16進数文字列）
String s4 = Double.toString(3.14);       // "3.14"

// String.valueOf() でも変換可能
String s5 = String.valueOf(42);          // "42"
String s6 = String.valueOf(true);        // "true"
\`\`\`

### 比較メソッド

\`\`\`java
// compareTo() - オブジェクト同士の比較（Comparableインターフェース）
Integer a = 10;
Integer b = 20;
System.out.println(a.compareTo(b));  // 負の値（a < b）
System.out.println(b.compareTo(a));  // 正の値（b > a）
System.out.println(a.compareTo(a));  // 0（等しい）

// static compare() - プリミティブ値同士の比較
System.out.println(Integer.compare(10, 20));  // 負の値
System.out.println(Double.compare(3.14, 2.71)); // 正の値

// equals() - 値の等価性を比較
Integer x = 128;
Integer y = 128;
System.out.println(x.equals(y));    // true（値が同じなのでtrue）
System.out.println(x == y);         // false（異なるオブジェクト）
\`\`\`

### 数学的なユーティリティメソッド

\`\`\`java
// max / min / sum（Java 8以降）
System.out.println(Integer.max(10, 20));   // 20
System.out.println(Integer.min(10, 20));   // 10
System.out.println(Integer.sum(10, 20));   // 30

System.out.println(Double.max(3.14, 2.71));  // 3.14

// これらはメソッド参照と組み合わせて使うと便利
List<Integer> numbers = List.of(3, 1, 4, 1, 5, 9);
int maxValue = numbers.stream()
    .reduce(Integer::max)
    .orElse(0);
System.out.println(maxValue);  // 9
\`\`\`

### NumberFormatException

数値に変換できない文字列を渡すと \`NumberFormatException\` が発生します。

\`\`\`java
// 正常なケース
int valid = Integer.parseInt("42");  // OK

// NumberFormatException が発生するケース
try {
    int invalid1 = Integer.parseInt("abc");     // 数値でない文字列
} catch (NumberFormatException e) {
    System.out.println("変換エラー: " + e.getMessage());
}

try {
    int invalid2 = Integer.parseInt("3.14");    // 小数点を含む（intに変換不可）
} catch (NumberFormatException e) {
    System.out.println("変換エラー: " + e.getMessage());
}

try {
    int invalid3 = Integer.parseInt("");         // 空文字列
} catch (NumberFormatException e) {
    System.out.println("変換エラー: " + e.getMessage());
}

try {
    int invalid4 = Integer.parseInt(null);       // null
} catch (NumberFormatException e) {
    System.out.println("変換エラー: " + e.getMessage());
}
\`\`\`

> **試験ポイント**: \`parseInt(null)\`、\`parseInt("")\`、\`parseInt("3.14")\` はすべて \`NumberFormatException\` をスローします。\`Boolean.parseBoolean(null)\` は例外をスローせず \`false\` を返すことに注意してください。`,
    },
    {
      id: "14-5",
      title: "注意点とキャッシュ",
      content: `## 注意点とキャッシュ

ラッパークラスとオートボクシングを使う際には、パフォーマンスや等価性の判定に関する重要な注意点があります。
特にキャッシュの仕組みは試験で頻出のトピックです。

### Integer キャッシュ（IntegerCache）

\`Integer.valueOf()\` は、-128 から 127 の範囲の値に対してキャッシュされたオブジェクトを返します。
この範囲内の値は同一のオブジェクトが再利用されるため、\`==\` で比較しても \`true\` になります。

\`\`\`java
// キャッシュ範囲内（-128 〜 127）
Integer a = 127;  // Integer.valueOf(127)
Integer b = 127;  // Integer.valueOf(127) → 同じオブジェクトが返される
System.out.println(a == b);      // true（同一オブジェクト）
System.out.println(a.equals(b)); // true

// キャッシュ範囲外
Integer c = 128;  // Integer.valueOf(128)
Integer d = 128;  // Integer.valueOf(128) → 新しいオブジェクトが生成される
System.out.println(c == d);      // false（異なるオブジェクト）
System.out.println(c.equals(d)); // true（値は同じ）
\`\`\`

> **試験ポイント**: \`Integer\` の \`==\` 比較は -128 〜 127 の範囲では \`true\` になりますが、範囲外では \`false\` になります。値の比較には常に \`equals()\` を使うべきです。

### 各ラッパークラスのキャッシュ範囲

\`\`\`java
// Byte: -128 〜 127（全範囲がキャッシュ）
Byte b1 = 100;
Byte b2 = 100;
System.out.println(b1 == b2);  // true

// Short: -128 〜 127
Short s1 = 127;
Short s2 = 127;
System.out.println(s1 == s2);  // true

// Long: -128 〜 127
Long l1 = 127L;
Long l2 = 127L;
System.out.println(l1 == l2);  // true

// Character: 0 〜 127
Character ch1 = 'A';  // 65
Character ch2 = 'A';
System.out.println(ch1 == ch2);  // true

// Boolean: true と false の2つだけ（常にキャッシュ）
Boolean bool1 = true;
Boolean bool2 = true;
System.out.println(bool1 == bool2);  // true

// Float, Double にはキャッシュがない
Double d1 = 1.0;
Double d2 = 1.0;
System.out.println(d1 == d2);  // false
\`\`\`

### NullPointerException に注意

アンボクシング時に \`null\` のラッパーオブジェクトからプリミティブ値を取り出そうとすると、
\`NullPointerException\` が発生します。

\`\`\`java
Integer num = null;

// アンボクシングで NullPointerException
// int value = num;  // NullPointerException!

// 条件式でも注意が必要
Boolean flag = null;
// if (flag) { }     // NullPointerException!

// 安全なパターン
if (num != null) {
    int value = num;
    System.out.println(value);
}

// 三項演算子でも注意
Integer x = null;
Integer y = 10;
// int result = (x != null) ? x : y;  // OK（xがnullでないときのみアンボクシング）
\`\`\`

### パフォーマンスへの影響

オートボクシングは便利ですが、大量のボクシング・アンボクシングが発生するとパフォーマンスに影響します。

\`\`\`java
// 悪い例：不要なオートボクシングが大量に発生
Long sum = 0L;
for (long i = 0; i < 1_000_000; i++) {
    sum += i;  // 毎回アンボクシング → 加算 → オートボクシングが発生
}

// 良い例：プリミティブ型を使う
long sumPrimitive = 0L;
for (long i = 0; i < 1_000_000; i++) {
    sumPrimitive += i;  // プリミティブ同士の演算のみ
}
\`\`\`

### == と equals() の使い分け

\`\`\`java
// ラッパークラスの比較では必ず equals() を使う
Integer a = 1000;
Integer b = 1000;
System.out.println(a == b);       // false（参照比較）
System.out.println(a.equals(b));  // true（値比較）

// 異なるラッパークラス間の equals() は常に false
Integer intVal = 42;
Long longVal = 42L;
System.out.println(intVal.equals(longVal));  // false（型が異なる）

// プリミティブ型同士なら == で値の比較ができる
int p1 = 1000;
int p2 = 1000;
System.out.println(p1 == p2);  // true（値比較）
\`\`\`

> **試験ポイント**: 異なるラッパークラス型同士の \`equals()\` は、値が同じでも型が異なるため常に \`false\` を返します。`,
    },
  ],
};
