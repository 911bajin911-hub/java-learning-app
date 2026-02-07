import { Chapter } from "@/types/lesson";

export const chapter4: Chapter = {
  id: 4,
  title: "制御構文",
  phase: 1,
  description: "条件分岐とパターンマッチングによるプログラムの流れの制御",
  sections: [
    {
      id: "4-1",
      title: "if文",
      content: `## if文

\`if\` 文は、条件に応じてプログラムの実行フローを分岐させる最も基本的な制御構文です。
条件式が \`true\` の場合にのみ、指定されたブロックのコードが実行されます。

### 基本構文

\`\`\`java
if (条件式) {
    // 条件式が true の場合に実行される処理
}
\`\`\`

### 基本的な使い方

\`\`\`java
int score = 80;

if (score >= 60) {
    System.out.println("合格です");
}
// 出力: 合格です

// 条件が false の場合は何も実行されない
int age = 15;
if (age >= 18) {
    System.out.println("成人です");
}
// 出力なし
\`\`\`

### 条件式の型に関する注意

Javaの \`if\` 文の条件式は、必ず \`boolean\` 型でなければなりません。
C言語のように \`0\` や \`null\` を条件式として使用することはできません。

\`\`\`java
int x = 1;
// if (x) { }           // コンパイルエラー！int は boolean ではない
if (x != 0) { }         // 正しい: boolean 式を使う

String str = null;
// if (str) { }          // コンパイルエラー！
if (str != null) { }     // 正しい
\`\`\`

### ブロックの省略

\`if\` 文のブロック内が1文だけの場合、波括弧 \`{}\` を省略できます。
ただし、可読性やバグの原因となるため、省略しないことが推奨されます。

\`\`\`java
int x = 10;

// 波括弧あり（推奨）
if (x > 5) {
    System.out.println("xは5より大きい");
}

// 波括弧なし（1文のみの場合は可能だが非推奨）
if (x > 5)
    System.out.println("xは5より大きい");

// よくある間違い: インデントに騙される
if (x > 5)
    System.out.println("xは5より大きい");   // if に属する
    System.out.println("常に実行される");    // if に属さない！常に実行される
\`\`\`

### 試験のポイント

- 条件式は必ず \`boolean\` 型でなければならない（整数や参照型は不可）
- 波括弧を省略した場合、\`if\` に属するのは直後の1文のみ
- \`if (条件式);\` のようにセミコロンを付けると空文になり、意図しない動作になる`,
    },
    {
      id: "4-2",
      title: "if-else文とネスト",
      content: `## if-else文とネスト

\`if-else\` 文を使うと、条件が \`true\` の場合と \`false\` の場合で異なる処理を実行できます。
さらに \`else if\` を使えば、複数の条件を順に評価できます。

### if-else の基本構文

\`\`\`java
int score = 45;

if (score >= 60) {
    System.out.println("合格です");
} else {
    System.out.println("不合格です");
}
// 出力: 不合格です
\`\`\`

### else if による多分岐

\`\`\`java
int score = 75;

if (score >= 90) {
    System.out.println("評価: A");
} else if (score >= 80) {
    System.out.println("評価: B");
} else if (score >= 70) {
    System.out.println("評価: C");
} else if (score >= 60) {
    System.out.println("評価: D");
} else {
    System.out.println("評価: F");
}
// 出力: 評価: C
\`\`\`

\`else if\` は上から順に評価され、最初に \`true\` になった条件のブロックのみが実行されます。
それ以降の条件は評価されません。

### if-else のネスト

\`if\` 文の中にさらに \`if\` 文を入れることができます。

\`\`\`java
int age = 25;
boolean hasLicense = true;

if (age >= 18) {
    if (hasLicense) {
        System.out.println("運転可能です");
    } else {
        System.out.println("免許を取得してください");
    }
} else {
    System.out.println("18歳未満は運転できません");
}
// 出力: 運転可能です
\`\`\`

### ダングリング else 問題

波括弧を省略した場合、\`else\` はどの \`if\` に対応するかが曖昧になることがあります。
Javaでは、\`else\` は**最も近い** \`if\` に対応します。

\`\`\`java
int x = 5;
int y = 10;

// 波括弧なしの場合（ダングリング else）
if (x > 3)
    if (y > 20)
        System.out.println("A");
    else
        System.out.println("B");  // この else は内側の if に対応
// 出力: B

// 意図を明確にするため、波括弧を使う
if (x > 3) {
    if (y > 20) {
        System.out.println("A");
    } else {
        System.out.println("B");
    }
}
\`\`\`

### 条件の組み合わせ

\`\`\`java
int age = 25;
String membership = "gold";

// 論理演算子を使って複数条件を組み合わせる
if (age >= 18 && membership.equals("gold")) {
    System.out.println("ゴールド会員特典が利用可能です");
} else if (age >= 18 && membership.equals("silver")) {
    System.out.println("シルバー会員特典が利用可能です");
} else if (age >= 18) {
    System.out.println("一般サービスが利用可能です");
} else {
    System.out.println("18歳未満はご利用いただけません");
}
\`\`\`

### 試験のポイント

- \`else if\` は上から順に評価され、最初に \`true\` になった分岐のみ実行される
- ダングリング else: \`else\` は最も近い \`if\` に対応する
- ネストが深くなると可読性が低下するため、適度にメソッドに切り出すことが重要
- \`else\` は省略可能だが、\`else\` 単独（\`if\` なし）では使えない`,
    },
    {
      id: "4-3",
      title: "switch文（従来）",
      content: `## switch文（従来）

\`switch\` 文は、1つの式の値に基づいて多方向に分岐する制御構文です。
\`if-else if\` チェーンの代替として、値による分岐が明確な場合に使用します。

### 基本構文

\`\`\`java
switch (式) {
    case 値1:
        // 式が値1に一致した場合の処理
        break;
    case 値2:
        // 式が値2に一致した場合の処理
        break;
    default:
        // どのcaseにも一致しなかった場合の処理
        break;
}
\`\`\`

### 基本的な使い方

\`\`\`java
int dayOfWeek = 3;

switch (dayOfWeek) {
    case 1:
        System.out.println("月曜日");
        break;
    case 2:
        System.out.println("火曜日");
        break;
    case 3:
        System.out.println("水曜日");
        break;
    case 4:
        System.out.println("木曜日");
        break;
    case 5:
        System.out.println("金曜日");
        break;
    case 6:
        System.out.println("土曜日");
        break;
    case 7:
        System.out.println("日曜日");
        break;
    default:
        System.out.println("無効な値です");
        break;
}
// 出力: 水曜日
\`\`\`

### switch式で使用可能な型

\`switch\` で使用可能な式の型は限られています。

\`\`\`java
// 使用可能な型:
// - byte, short, char, int（およびそのラッパークラス）
// - String（Java 7以降）
// - enum（Java 5以降）

// int の例
int num = 2;
switch (num) {
    case 1: System.out.println("one"); break;
    case 2: System.out.println("two"); break;  // 実行される
    default: System.out.println("other"); break;
}

// String の例（Java 7+）
String color = "red";
switch (color) {
    case "red":
        System.out.println("赤");
        break;
    case "blue":
        System.out.println("青");
        break;
    default:
        System.out.println("その他");
        break;
}

// long, float, double, boolean は使用不可
// long x = 10L;
// switch (x) { }  // コンパイルエラー！
\`\`\`

### フォールスルー（break の省略）

\`break\` を書かないと、次の \`case\` の処理にそのまま「落ちて」いきます。
これを**フォールスルー**と呼びます。

\`\`\`java
int month = 8;
String season;

switch (month) {
    case 3: case 4: case 5:
        season = "春";
        break;
    case 6: case 7: case 8:
        season = "夏";
        break;
    case 9: case 10: case 11:
        season = "秋";
        break;
    case 12: case 1: case 2:
        season = "冬";
        break;
    default:
        season = "不明";
        break;
}
System.out.println(season);  // 夏
\`\`\`

\`\`\`java
// フォールスルーの罠
int x = 1;
switch (x) {
    case 1:
        System.out.println("1");
        // break を忘れている！
    case 2:
        System.out.println("2");
        // break を忘れている！
    case 3:
        System.out.println("3");
        break;
}
// 出力: 1, 2, 3 （すべて実行される）
\`\`\`

### case の制約

\`\`\`java
// case の値はコンパイル時定数でなければならない
final int CONST = 10;
int variable = 20;

switch (variable) {
    case CONST:       // OK: final 変数はコンパイル時定数
        break;
    case 20:          // OK: リテラル
        break;
    case 10 + 15:     // OK: コンパイル時に計算可能な定数式
        break;
    // case variable:  // コンパイルエラー！変数は使えない
}

// case の値は重複してはならない
// case 10:
// case 10:  // コンパイルエラー！重複
\`\`\`

### default の位置

\`\`\`java
// default はどの位置にも書けるが、最後に書くのが一般的
int x = 5;
switch (x) {
    default:
        System.out.println("default");
        // break がないとフォールスルーする
    case 1:
        System.out.println("1");
        break;
    case 2:
        System.out.println("2");
        break;
}
// x=5: "default" と "1" が出力される（フォールスルー）
// x=1: "1" のみ出力
\`\`\`

### 試験のポイント

- \`switch\` で使える型: \`byte\`, \`short\`, \`char\`, \`int\`, \`String\`, \`enum\`（\`long\` 等は不可）
- \`break\` を忘れるとフォールスルーが発生する
- \`case\` の値はコンパイル時定数でなければならない
- \`default\` は任意の位置に記述可能（ただしフォールスルーに注意）
- \`case\` の値は重複してはならない`,
    },
    {
      id: "4-4",
      title: "switch式（Java14+）",
      content: `## switch式（Java 14+）

Java 14で正式導入された**switch式**は、従来の \`switch\` 文を大幅に改善し、
値を返す式として使用でき、アロー構文によりフォールスルーの問題を解消します。

### アロー構文（->）

\`\`\`java
int dayOfWeek = 3;

// 従来の switch 文
String day1;
switch (dayOfWeek) {
    case 1: day1 = "月曜日"; break;
    case 2: day1 = "火曜日"; break;
    case 3: day1 = "水曜日"; break;
    default: day1 = "その他"; break;
}

// switch 式（アロー構文）
String day2 = switch (dayOfWeek) {
    case 1 -> "月曜日";
    case 2 -> "火曜日";
    case 3 -> "水曜日";
    default -> "その他";
};
// セミコロンが必要（式全体の終端）
System.out.println(day2);  // 水曜日
\`\`\`

### アロー構文の特徴

- \`->\` を使うと**フォールスルーが発生しない**
- \`break\` は不要
- 各 \`case\` で複数の文を実行する場合はブロック \`{}\` を使用

\`\`\`java
int code = 2;

String message = switch (code) {
    case 1 -> "成功";
    case 2 -> {
        // 複数の文を実行する場合はブロックを使う
        System.out.println("エラーコード: " + code);
        yield "失敗";  // ブロック内では yield で値を返す
    }
    default -> "不明";
};
System.out.println(message);
\`\`\`

### yield キーワード

\`switch\` 式のブロック内から値を返すには、\`yield\` キーワードを使用します。
\`return\` はメソッドからの復帰、\`yield\` は \`switch\` 式からの値の返却です。

\`\`\`java
int month = 8;

String season = switch (month) {
    case 3, 4, 5 -> "春";
    case 6, 7, 8 -> "夏";
    case 9, 10, 11 -> "秋";
    case 12, 1, 2 -> "冬";
    default -> {
        System.out.println("想定外の月: " + month);
        yield "不明";
    }
};
System.out.println(season);  // 夏
\`\`\`

### 複数のcaseラベル

\`\`\`java
// 従来の switch 文（複数 case のグループ化）
switch (dayOfWeek) {
    case 1: case 2: case 3: case 4: case 5:
        System.out.println("平日");
        break;
    case 6: case 7:
        System.out.println("休日");
        break;
}

// switch 式（カンマで複数の値を列挙）
String type = switch (dayOfWeek) {
    case 1, 2, 3, 4, 5 -> "平日";
    case 6, 7 -> "休日";
    default -> "不明";
};
\`\`\`

### 網羅性チェック

\`switch\` 式では、すべての可能な値をカバーする必要があります（網羅性チェック）。

\`\`\`java
// enum を使った場合
enum Season { SPRING, SUMMER, AUTUMN, WINTER }

Season s = Season.SUMMER;

// enum のすべての値をカバーしていれば default 不要
String jp = switch (s) {
    case SPRING -> "春";
    case SUMMER -> "夏";
    case AUTUMN -> "秋";
    case WINTER -> "冬";
};
// すべての enum 定数をカバーしているので default は省略可能

// int や String の場合は default が必須
int x = 5;
String result = switch (x) {
    case 1 -> "one";
    case 2 -> "two";
    default -> "other";  // default がないとコンパイルエラー
};
\`\`\`

### 従来のswitch文でのyield

従来のコロン構文でも、\`switch\` 式として使用できます。

\`\`\`java
int code = 1;

String status = switch (code) {
    case 1:
        yield "成功";       // コロン構文では yield で値を返す
    case 2:
        yield "失敗";
    default:
        yield "不明";
};
// コロン構文 + switch式の場合、break は使えない（yield を使用）
\`\`\`

### 試験のポイント

- switch式はJava 14で正式導入（プレビューはJava 12から）
- アロー構文（\`->\`）を使うとフォールスルーは発生しない
- ブロック内で値を返すには \`yield\` を使う（\`return\` ではない）
- switch式では網羅性が必要（\`enum\` 全値カバーか \`default\` が必須）
- カンマ区切りで複数の \`case\` 値を1行にまとめられる
- switch式の末尾にはセミコロン \`;\` が必要`,
    },
    {
      id: "4-5",
      title: "パターンマッチング（Java16+）",
      content: `## パターンマッチング（Java 16+）

Java 16以降、\`instanceof\` のパターンマッチングが正式に導入されました。
さらにJava 21では、\`switch\` でのパターンマッチングも正式に利用可能になり、
型に基づく分岐がより簡潔に記述できるようになっています。

### instanceof のパターンマッチング（Java 16+）

従来の \`instanceof\` では、型チェック後に明示的なキャストが必要でしたが、
パターンマッチングにより1行で型チェックとキャスト済み変数の宣言が可能です。

\`\`\`java
// 従来の書き方
Object obj = "Hello, Java!";
if (obj instanceof String) {
    String str = (String) obj;  // キャストが必要
    System.out.println(str.length());
}

// パターンマッチング（Java 16+）
if (obj instanceof String str) {
    // str は String 型として利用可能（キャスト不要）
    System.out.println(str.length());
}
\`\`\`

### パターン変数のスコープ

パターン変数のスコープは、変数が確実に有効な範囲に限定されます。

\`\`\`java
Object obj = "Hello";

// パターン変数は if ブロック内で有効
if (obj instanceof String str) {
    System.out.println(str.toUpperCase());  // OK
}
// System.out.println(str);  // コンパイルエラー！スコープ外

// 否定条件でのスコープ
if (!(obj instanceof String str)) {
    System.out.println("Stringではありません");
    // str はここでは使えない
} else {
    System.out.println(str.toUpperCase());  // OK: else ブロックで有効
}

// 論理演算子との組み合わせ
if (obj instanceof String str && str.length() > 3) {
    // && の右辺で str を使用可能（短絡評価で安全）
    System.out.println(str);
}

// || では使えない（型が保証されないため）
// if (obj instanceof String str || str.length() > 3) {  // コンパイルエラー！
// }
\`\`\`

### switchでのパターンマッチング（Java 21+）

Java 21で正式導入されたswitch式でのパターンマッチングにより、
型に応じた分岐を \`switch\` 式で記述できます。

\`\`\`java
// 型パターンを使った switch 式
static String formatValue(Object obj) {
    return switch (obj) {
        case Integer i -> "整数: " + i;
        case Long l    -> "長整数: " + l;
        case Double d  -> "小数: " + String.format("%.2f", d);
        case String s  -> "文字列: " + s;
        case null      -> "null";
        default        -> "その他: " + obj.getClass().getName();
    };
}
\`\`\`

### ガード付きパターン（when）

Java 21では、パターンに追加条件（ガード）を指定できます。

\`\`\`java
static String classify(Object obj) {
    return switch (obj) {
        case Integer i when i > 0  -> "正の整数: " + i;
        case Integer i when i < 0  -> "負の整数: " + i;
        case Integer i             -> "ゼロ";
        case String s when s.isEmpty() -> "空文字列";
        case String s              -> "文字列: " + s;
        case null                  -> "null";
        default                    -> "その他";
    };
}

// 使用例
System.out.println(classify(42));     // 正の整数: 42
System.out.println(classify(-5));     // 負の整数: -5
System.out.println(classify(0));      // ゼロ
System.out.println(classify(""));     // 空文字列
System.out.println(classify("Hi"));   // 文字列: Hi
\`\`\`

### null の扱い

従来の \`switch\` 文では、\`null\` が渡されると \`NullPointerException\` が発生していましたが、
パターンマッチング \`switch\` では \`null\` を明示的にハンドリングできます。

\`\`\`java
static String process(String input) {
    return switch (input) {
        case null -> "入力がnullです";
        case String s when s.isBlank() -> "空またはスペースのみ";
        case String s -> "入力: " + s;
    };
}
\`\`\`

### sealed クラスとの組み合わせ

\`sealed\` クラス（Java 17+）と組み合わせると、網羅性チェックが強化されます。

\`\`\`java
sealed interface Shape permits Circle, Rectangle, Triangle {}
record Circle(double radius) implements Shape {}
record Rectangle(double width, double height) implements Shape {}
record Triangle(double base, double height) implements Shape {}

static double area(Shape shape) {
    return switch (shape) {
        case Circle c    -> Math.PI * c.radius() * c.radius();
        case Rectangle r -> r.width() * r.height();
        case Triangle t  -> 0.5 * t.base() * t.height();
        // sealed なので全サブタイプをカバーしていれば default 不要
    };
}
\`\`\`

### 試験のポイント

- \`instanceof\` パターンマッチング（Java 16+）はキャストを自動化する
- パターン変数のスコープは「変数が確実に有効な範囲」に限定される
- \`&&\` の右辺ではパターン変数を使えるが、\`||\` では使えない
- switch パターンマッチング（Java 21+）では \`null\` の明示的ハンドリングが可能
- \`when\` ガードで追加条件を指定できる
- \`sealed\` クラスと組み合わせることで網羅性チェックが効果的に機能する`,
    },
  ],
};
