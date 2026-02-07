import { Chapter } from "@/types/lesson";

export const chapter3: Chapter = {
  id: 3,
  title: "演算子",
  phase: 1,
  description: "計算や比較を行う演算子",
  sections: [
    {
      id: "3-1",
      title: "算術演算子",
      content: `## 算術演算子

算術演算子は数値の計算に使用される演算子です。
基本的な四則演算に加え、剰余演算やインクリメント・デクリメント演算子があります。

### 基本的な算術演算子

| 演算子 | 意味 | 例 | 結果 |
|:---:|:---|:---|:---|
| \`+\` | 加算 | \`5 + 3\` | \`8\` |
| \`-\` | 減算 | \`5 - 3\` | \`2\` |
| \`*\` | 乗算 | \`5 * 3\` | \`15\` |
| \`/\` | 除算 | \`5 / 3\` | \`1\`（整数除算） |
| \`%\` | 剰余 | \`5 % 3\` | \`2\` |

### 整数除算と浮動小数点除算

\`\`\`java
// 整数同士の除算 → 小数部は切り捨てられる
int a = 7 / 2;          // 3（小数部切り捨て）
int b = -7 / 2;         // -3（ゼロ方向に切り捨て）

// 一方が浮動小数点型なら浮動小数点除算になる
double c = 7.0 / 2;     // 3.5
double d = 7 / 2.0;     // 3.5
double e = (double) 7 / 2; // 3.5（キャストして浮動小数点除算に）

// よくある間違い
double f = 7 / 2;       // 3.0（先に整数除算が行われてから double に変換）
\`\`\`

### 剰余演算子

\`\`\`java
// 割り算の余りを求める
int remainder = 10 % 3;   // 1
int r2 = -10 % 3;         // -1（被除数の符号に従う）
int r3 = 10 % -3;         // 1（被除数の符号に従う）

// 浮動小数点の剰余も可能
double dr = 10.5 % 3.2;   // 0.8999... (≈ 0.9)

// 偶数・奇数の判定に使用
int num = 15;
if (num % 2 == 0) {
    System.out.println("偶数");
} else {
    System.out.println("奇数");  // こちらが出力
}
\`\`\`

### ゼロ除算

\`\`\`java
// 整数のゼロ除算 → ArithmeticException（実行時エラー）
// int error = 10 / 0;   // ArithmeticException

// 浮動小数点のゼロ除算 → 例外は発生しない
double inf = 10.0 / 0;   // Infinity（正の無限大）
double negInf = -10.0 / 0; // -Infinity（負の無限大）
double nan = 0.0 / 0;    // NaN（Not a Number）

System.out.println(Double.isInfinite(inf));  // true
System.out.println(Double.isNaN(nan));       // true
\`\`\`

### インクリメント・デクリメント演算子

\`\`\`java
int x = 10;

// 前置（先に増減してから値を使う）
int a = ++x;  // x=11, a=11（先に x を 11 にしてから代入）
int b = --x;  // x=10, b=10（先に x を 10 にしてから代入）

// 後置（先に値を使ってから増減する）
int c = x++;  // c=10, x=11（先に 10 を代入してから x を 11 に）
int d = x--;  // d=11, x=10（先に 11 を代入してから x を 10 に）
\`\`\`

\`\`\`java
// 試験でよく出る問題パターン
int i = 5;
int result = i++ + ++i;
// i++ → 5を使用、iは6になる
// ++i → iを7にしてから7を使用
// result = 5 + 7 = 12, i = 7
System.out.println(result);  // 12
System.out.println(i);       // 7
\`\`\`

### 文字列連結演算子

\`\`\`java
// + は文字列連結にも使われる
String greeting = "Hello" + " " + "World"; // "Hello World"

// 文字列と数値の連結
String s1 = "値は" + 42;       // "値は42"
String s2 = 1 + 2 + "abc";    // "3abc"（左から評価）
String s3 = "abc" + 1 + 2;    // "abc12"（文字列結合が優先）
String s4 = "abc" + (1 + 2);  // "abc3"（括弧内が先に計算）
\`\`\`

### 試験のポイント

- 整数同士の除算は切り捨てられる（\`7 / 2 = 3\`）
- 整数のゼロ除算は \`ArithmeticException\`、浮動小数点のゼロ除算は \`Infinity\` / \`NaN\`
- 前置・後置インクリメントの評価順序を正確に理解すること
- 文字列連結での評価順序（左から右へ）に注意`,
    },
    {
      id: "3-2",
      title: "比較演算子",
      content: `## 比較演算子

比較演算子は2つの値を比較し、結果を \`boolean\`（\`true\` / \`false\`）で返します。

### 比較演算子一覧

| 演算子 | 意味 | 例 | 結果 |
|:---:|:---|:---|:---|
| \`==\` | 等しい | \`5 == 5\` | \`true\` |
| \`!=\` | 等しくない | \`5 != 3\` | \`true\` |
| \`<\` | より小さい | \`3 < 5\` | \`true\` |
| \`>\` | より大きい | \`5 > 3\` | \`true\` |
| \`<=\` | 以下 | \`5 <= 5\` | \`true\` |
| \`>=\` | 以上 | \`5 >= 3\` | \`true\` |

### プリミティブ型の比較

\`\`\`java
int a = 10, b = 20;
System.out.println(a == b);   // false
System.out.println(a != b);   // true
System.out.println(a < b);    // true
System.out.println(a > b);    // false
System.out.println(a <= 10);  // true
System.out.println(a >= 10);  // true

// 異なるプリミティブ型同士の比較（自動型昇格が行われる）
int i = 10;
double d = 10.0;
System.out.println(i == d);   // true（int → double に昇格して比較）

char c = 'A';     // 65
int n = 65;
System.out.println(c == n);   // true（char → int に昇格して比較）
\`\`\`

### 参照型の比較（== と equals）

\`\`\`java
// == は参照（アドレス）を比較する
String s1 = new String("Hello");
String s2 = new String("Hello");
System.out.println(s1 == s2);      // false（異なるオブジェクト）
System.out.println(s1.equals(s2)); // true（内容が同じ）

// 文字列リテラルは文字列プールで共有される
String s3 = "Hello";
String s4 = "Hello";
System.out.println(s3 == s4);      // true（同じ文字列プールの参照）
System.out.println(s3.equals(s4)); // true
\`\`\`

### ラッパークラスの比較と Integer キャッシュ

\`\`\`java
// Integer のキャッシュ（-128 〜 127）
Integer x1 = 127;
Integer x2 = 127;
System.out.println(x1 == x2);      // true（キャッシュ範囲内）

Integer y1 = 128;
Integer y2 = 128;
System.out.println(y1 == y2);      // false（キャッシュ範囲外）
System.out.println(y1.equals(y2)); // true（内容は同じ）

// 常に equals() を使うのが安全
\`\`\`

### null の比較

\`\`\`java
String str = null;

// null との比較は == を使用（equals はNullPointerExceptionの危険）
System.out.println(str == null);    // true
// System.out.println(str.equals(null)); // NullPointerException！

// null 同士の比較
System.out.println(null == null);   // true
\`\`\`

### 浮動小数点の比較における注意

\`\`\`java
// 浮動小数点数の計算には誤差がある
double result = 0.1 + 0.2;
System.out.println(result);         // 0.30000000000000004
System.out.println(result == 0.3);  // false！

// 許容誤差（イプシロン）を使った比較
double epsilon = 1e-10;
System.out.println(Math.abs(result - 0.3) < epsilon); // true
\`\`\`

### 試験のポイント

- プリミティブ型の \`==\` は値を比較、参照型の \`==\` は参照を比較
- 文字列リテラルの比較では \`==\` が \`true\` になる場合がある（文字列プール）
- \`Integer\` のキャッシュ範囲（-128 〜 127）は頻出テーマ
- 浮動小数点の \`==\` 比較は信頼できない`,
    },
    {
      id: "3-3",
      title: "論理演算子",
      content: `## 論理演算子

論理演算子は \`boolean\` 値を組み合わせて、複合的な条件を作成するために使用します。

### 論理演算子一覧

| 演算子 | 名前 | 意味 | 例 |
|:---:|:---|:---|:---|
| \`&&\` | 論理AND（短絡） | 両方 true なら true | \`true && false\` → \`false\` |
| \`\\|\\|\` | 論理OR（短絡） | どちらか true なら true | \`true \\|\\| false\` → \`true\` |
| \`!\` | 論理NOT | 真偽を反転 | \`!true\` → \`false\` |
| \`&\` | 論理AND（非短絡） | 両方 true なら true | \`true & false\` → \`false\` |
| \`\\|\` | 論理OR（非短絡） | どちらか true なら true | \`true \\| false\` → \`true\` |
| \`^\` | 排他的OR | 異なれば true | \`true ^ false\` → \`true\` |

### 短絡評価（ショートサーキット）

\`&&\` と \`||\` は**短絡評価**を行います。左辺だけで結果が確定する場合、右辺は評価されません。

\`\`\`java
int x = 0;

// && の短絡評価: 左辺が false なら右辺は評価されない
boolean result1 = (x != 0) && (10 / x > 1);
// x が 0 なので左辺は false → 右辺の 10/0 は実行されない → 例外回避

// || の短絡評価: 左辺が true なら右辺は評価されない
boolean result2 = (x == 0) || (10 / x > 1);
// x が 0 なので左辺は true → 右辺は評価されない → 例外回避
\`\`\`

### 非短絡演算子（& と |）

\`&\` と \`|\` は常に**両辺を評価**します。

\`\`\`java
int x = 0;

// & は常に両辺を評価する
// boolean result = (x != 0) & (10 / x > 1);
// → 左辺が false でも右辺を評価 → ArithmeticException！

// 短絡 vs 非短絡の違いを示す例
int a = 5;
boolean r1 = (a > 10) && (++a > 5);
System.out.println(a);  // 5（右辺は評価されない）

int b = 5;
boolean r2 = (b > 10) & (++b > 5);
System.out.println(b);  // 6（右辺も評価される）
\`\`\`

### 排他的OR（XOR）

\`\`\`java
// ^ は排他的OR: 2つの値が異なる場合に true
System.out.println(true ^ true);    // false
System.out.println(true ^ false);   // true
System.out.println(false ^ true);   // true
System.out.println(false ^ false);  // false
\`\`\`

### 論理NOT

\`\`\`java
boolean flag = true;
System.out.println(!flag);       // false
System.out.println(!!flag);      // true（二重否定）
System.out.println(!(5 > 3));    // false
\`\`\`

### 実用的な使用例

\`\`\`java
// null チェックと組み合わせた安全なアクセス
String name = null;
if (name != null && name.length() > 0) {
    // 短絡評価により、name が null の場合 length() は呼ばれない
    System.out.println("名前: " + name);
}

// 範囲チェック
int age = 25;
if (age >= 18 && age <= 65) {
    System.out.println("就労可能年齢です");
}

// 複数条件の組み合わせ
boolean isWeekend = true;
boolean isHoliday = false;
if (isWeekend || isHoliday) {
    System.out.println("休日です");
}
\`\`\`

### 試験のポイント

- \`&&\` / \`||\` は短絡評価、\`&\` / \`|\` は非短絡評価
- 短絡評価では右辺が評価されない場合がある（副作用に注意）
- null チェックと \`&&\` の組み合わせは頻出パターン
- \`^\`（XOR）は「2つの値が異なる場合にtrue」`,
    },
    {
      id: "3-4",
      title: "ビット演算子",
      content: `## ビット演算子

ビット演算子は、整数値をビット（2進数の各桁）単位で操作する演算子です。
低レベルのデータ操作やフラグ管理に使用されます。

### ビット演算子一覧

| 演算子 | 名前 | 意味 |
|:---:|:---|:---|
| \`&\` | ビットAND | 両方のビットが1なら1 |
| \`\\|\` | ビットOR | どちらかのビットが1なら1 |
| \`^\` | ビットXOR | ビットが異なれば1 |
| \`~\` | ビットNOT | すべてのビットを反転 |
| \`<<\` | 左シフト | ビットを左にシフト |
| \`>>\` | 符号付き右シフト | ビットを右にシフト（符号ビット維持） |
| \`>>>\` | 符号なし右シフト | ビットを右にシフト（0で埋める） |

### ビット論理演算

\`\`\`java
int a = 0b1100;  // 12
int b = 0b1010;  // 10

// AND: 両方1の位だけ1
int and = a & b;  // 0b1000 = 8
System.out.println(Integer.toBinaryString(and)); // "1000"

// OR: どちらか1の位は1
int or = a | b;   // 0b1110 = 14
System.out.println(Integer.toBinaryString(or));  // "1110"

// XOR: 異なる位だけ1
int xor = a ^ b;  // 0b0110 = 6
System.out.println(Integer.toBinaryString(xor)); // "110"

// NOT: 全ビット反転
int not = ~a;      // ...11110011 = -13
System.out.println(not); // -13
// ~n = -(n+1) という関係がある
\`\`\`

### シフト演算子

\`\`\`java
int x = 8;  // 0b1000

// 左シフト: ビットを左に移動（空いた右側は0で埋める）
int leftShift = x << 2;  // 0b100000 = 32
// 左シフト n ビット ≒ 2^n 倍
System.out.println(8 << 1);  // 16 (8 × 2)
System.out.println(8 << 2);  // 32 (8 × 4)
System.out.println(8 << 3);  // 64 (8 × 8)

// 符号付き右シフト: ビットを右に移動（符号ビットで埋める）
int rightShift = x >> 2;  // 0b10 = 2
// 右シフト n ビット ≒ 2^n で割る
System.out.println(32 >> 1);   // 16 (32 / 2)
System.out.println(32 >> 2);   // 8  (32 / 4)

// 負の数の符号付き右シフト
int neg = -8;
System.out.println(neg >> 1);  // -4（符号ビット1で埋められる）
System.out.println(neg >> 2);  // -2

// 符号なし右シフト: 常に0で埋める
System.out.println(-1 >>> 28); // 15
// -1 は全ビットが1 → 右に28シフト → 下位4ビットのみ残る → 0b1111 = 15
\`\`\`

### フラグ管理での活用

\`\`\`java
// ビット演算はフラグの管理に便利
final int READ    = 0b001;  // 1: 読み取り権限
final int WRITE   = 0b010;  // 2: 書き込み権限
final int EXECUTE = 0b100;  // 4: 実行権限

// フラグの設定（OR演算）
int permission = READ | WRITE;  // 0b011 = 3（読み書き可能）

// フラグの確認（AND演算）
boolean canRead = (permission & READ) != 0;      // true
boolean canExecute = (permission & EXECUTE) != 0; // false

// フラグの追加（OR演算）
permission = permission | EXECUTE;  // 0b111 = 7（全権限）

// フラグの除去（AND + NOT演算）
permission = permission & ~WRITE;   // 0b101 = 5（書き込み権限除去）
\`\`\`

### ビット演算子 vs 論理演算子

\`\`\`java
// boolean に対して使う場合の違い
boolean a = true, b = false;

// 論理演算子（短絡評価あり）
boolean r1 = a && b;   // false（b が false なので短絡可能）
boolean r2 = a || b;   // true（a が true なので短絡）

// ビット演算子をbooleanに使う場合（短絡評価なし）
boolean r3 = a & b;    // false（常に両辺を評価）
boolean r4 = a | b;    // true（常に両辺を評価）
\`\`\`

### 試験のポイント

- \`<<\`, \`>>\`, \`>>>\` の3つのシフト演算子の違いを理解すること
- \`>>\` は符号ビットを維持、\`>>>\` は0で埋める
- 左シフト1回は2倍、右シフト1回は2で割るのと同等
- \`~n = -(n+1)\` の関係を覚えておくと便利`,
    },
    {
      id: "3-5",
      title: "三項演算子",
      content: `## 三項演算子

三項演算子（条件演算子）は、条件に基づいて2つの値のうちどちらかを選択する演算子です。
\`if-else\` 文を1行で書ける便利な演算子です。

### 基本構文

\`\`\`java
// 構文: 条件式 ? 真の場合の値 : 偽の場合の値
変数 = 条件 ? 値1 : 値2;
\`\`\`

### 基本的な使い方

\`\`\`java
int age = 20;

// if-else で書く場合
String category;
if (age >= 18) {
    category = "大人";
} else {
    category = "子供";
}

// 三項演算子で書く場合（1行で簡潔に）
String category2 = (age >= 18) ? "大人" : "子供";
System.out.println(category2);  // "大人"
\`\`\`

### さまざまな使用例

\`\`\`java
// 最大値を求める
int a = 10, b = 20;
int max = (a > b) ? a : b;
System.out.println(max);  // 20

// 絶対値を求める
int num = -5;
int abs = (num >= 0) ? num : -num;
System.out.println(abs);  // 5

// null チェック
String name = null;
String displayName = (name != null) ? name : "名無し";
System.out.println(displayName);  // "名無し"

// 偶数・奇数の判定
int x = 7;
String evenOdd = (x % 2 == 0) ? "偶数" : "奇数";
System.out.println(evenOdd);  // "奇数"
\`\`\`

### 三項演算子のネスト

三項演算子はネスト（入れ子）にすることも可能ですが、可読性が低下するため注意が必要です。

\`\`\`java
int score = 75;

// ネストした三項演算子
String grade = (score >= 90) ? "A" :
               (score >= 80) ? "B" :
               (score >= 70) ? "C" :
               (score >= 60) ? "D" : "F";
System.out.println(grade);  // "C"

// 可読性のため、複雑な条件は if-else を使う方が望ましい
\`\`\`

### 三項演算子の型ルール

\`\`\`java
// 真の値と偽の値は互換性のある型でなければならない
int a = 10;
// String result = (a > 5) ? "大きい" : 0; // コンパイルエラー: String と int

// 型の自動昇格が行われる場合
int x = 5;
double y = 3.14;
// 条件式の結果の型は、より大きい型に統一される
double result = (x > 3) ? x : y;  // int が double に昇格
System.out.println(result);  // 5.0

// null を含む場合
Integer num = null;
int value = (num != null) ? num : 0;  // NullPointerException を安全に回避
\`\`\`

### 三項演算子を式として使う

\`\`\`java
// メソッドの引数として直接使用
System.out.println((10 > 5) ? "Yes" : "No");  // "Yes"

// 文字列連結の中で使用
int count = 3;
System.out.println("アイテム: " + count + "個" +
    ((count > 5) ? "（多い）" : "（少ない）"));
// "アイテム: 3個（少ない）"
\`\`\`

### 試験のポイント

- 三項演算子は**式**であり、値を返す（\`if-else\` は文）
- 真の値と偽の値の型に互換性がなければコンパイルエラー
- 三項演算子の結果を変数に代入する場合、型の自動昇格が適用される
- ネストした三項演算子の評価順序を正確に追えること`,
    },
    {
      id: "3-6",
      title: "instanceof演算子",
      content: `## instanceof演算子

\`instanceof\` 演算子は、オブジェクトが特定の型（クラスやインターフェース）のインスタンスであるかを判定します。
結果は \`boolean\` で返されます。

### 基本構文

\`\`\`java
// 構文: オブジェクト instanceof 型
boolean result = obj instanceof ClassName;
\`\`\`

### 基本的な使い方

\`\`\`java
String str = "Hello";
Integer num = 42;
Object obj = "World";

System.out.println(str instanceof String);  // true
System.out.println(num instanceof Integer); // true
System.out.println(obj instanceof String);  // true（実際の型は String）
System.out.println(obj instanceof Object);  // true（すべてのクラスは Object を継承）
\`\`\`

### 継承関係での instanceof

\`\`\`java
class Animal { }
class Dog extends Animal { }
class Cat extends Animal { }

public class InstanceofDemo {
    public static void main(String[] args) {
        Animal animal = new Dog();

        System.out.println(animal instanceof Animal); // true
        System.out.println(animal instanceof Dog);    // true（実際の型は Dog）
        System.out.println(animal instanceof Cat);    // false

        // Object 型との比較
        System.out.println(animal instanceof Object); // true
    }
}
\`\`\`

### インターフェースとの組み合わせ

\`\`\`java
interface Flyable { }
interface Swimmable { }

class Duck implements Flyable, Swimmable { }
class Penguin implements Swimmable { }

public class InterfaceInstanceof {
    public static void main(String[] args) {
        Flyable bird = new Duck();

        System.out.println(bird instanceof Flyable);   // true
        System.out.println(bird instanceof Swimmable); // true
        System.out.println(bird instanceof Duck);      // true

        Swimmable swimmer = new Penguin();
        System.out.println(swimmer instanceof Flyable); // false
    }
}
\`\`\`

### null の判定

\`\`\`java
// null に対する instanceof は常に false
String nullStr = null;
System.out.println(nullStr instanceof String);  // false
System.out.println(null instanceof Object);     // false
// null は NullPointerException を発生させない点に注意
\`\`\`

### パターンマッチング instanceof（Java 16以降）

Java 16から、\`instanceof\` でパターンマッチングが使えるようになりました。
型チェックとキャストを1行で行えます。

\`\`\`java
// 従来の書き方
Object obj = "Hello, Java!";
if (obj instanceof String) {
    String str = (String) obj;  // 明示的なキャストが必要
    System.out.println(str.toUpperCase());
}

// パターンマッチング instanceof（Java 16+）
if (obj instanceof String str) {
    // str は自動的に String 型にキャストされている
    System.out.println(str.toUpperCase());
}

// else ブロックでの変数スコープ
if (!(obj instanceof String str)) {
    System.out.println("String ではありません");
    // str はここでは使えない
} else {
    // str はここで使える
    System.out.println(str.length());
}
\`\`\`

### パターンマッチングの活用例

\`\`\`java
// 複数の型に対する処理分岐
public static String describe(Object obj) {
    if (obj instanceof Integer i) {
        return "整数: " + i;
    } else if (obj instanceof String s) {
        return "文字列(長さ" + s.length() + "): " + s;
    } else if (obj instanceof double[] arr) {
        return "double配列(要素数" + arr.length + ")";
    } else {
        return "不明な型: " + obj.getClass().getName();
    }
}
\`\`\`

### コンパイルエラーになるケース

\`\`\`java
// 明らかに関係のない型同士の比較はコンパイルエラー
String str = "Hello";
// System.out.println(str instanceof Integer); // コンパイルエラー！

// final クラス同士の比較で継承関係がない場合もエラー
Integer num = 42;
// System.out.println(num instanceof String);  // コンパイルエラー！

// プリミティブ型には使えない
// int x = 10;
// System.out.println(x instanceof Integer);   // コンパイルエラー！
\`\`\`

### 試験のポイント

- \`null instanceof 型\` は常に \`false\`（例外は発生しない）
- 継承関係にないクラス同士の \`instanceof\` はコンパイルエラー
- パターンマッチング \`instanceof\`（Java 16+）の変数スコープを理解すること
- プリミティブ型には \`instanceof\` は使えない
- \`instanceof\` は左辺が右辺の型、またはそのサブクラスなら \`true\``,
    },
  ],
};
