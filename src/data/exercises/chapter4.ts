import { Exercise } from "@/types/exercise";

export const chapter4Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "4-mc-1",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint x = 5;\nif (x > 3)\n    System.out.print(\"A\");\n    System.out.print(\"B\");\n```",
    options: ["A", "AB", "B", "コンパイルエラー"],
    correctIndexes: [1],
    explanation:
      "if文に波括弧がない場合、直後の1文のみがif文の対象になります。`x > 3` は true なので \"A\" が出力されます。2つ目の `System.out.print(\"B\")` はif文とは無関係に常に実行されるため、結果は \"AB\" です。インデントはJavaの実行に影響しません。",
  },
  {
    type: "multiple_choice",
    id: "4-mc-2",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint score = 75;\nif (score >= 90) {\n    System.out.print(\"A\");\n} else if (score >= 70) {\n    System.out.print(\"B\");\n} else if (score >= 50) {\n    System.out.print(\"C\");\n} else {\n    System.out.print(\"D\");\n}\n```",
    options: ["A", "B", "BC", "C"],
    correctIndexes: [1],
    explanation:
      "if-else if-else文では、最初に true になった条件のブロックのみが実行されます。`score >= 90` は false、`score >= 70` は true なので \"B\" が出力されます。`score >= 50` も true ですが、else if のため評価されません。",
  },
  {
    type: "multiple_choice",
    id: "4-mc-3",
    question:
      "switch文のcase句で使用できない型はどれですか？",
    options: ["int", "String", "long", "char"],
    correctIndexes: [2],
    explanation:
      "switch文では `byte`, `short`, `char`, `int` とそのラッパークラス、`String`（Java 7以降）、`enum` が使用できます。`long`, `float`, `double`, `boolean` は使用できません。これはOracle Java認定試験でも頻出のポイントです。",
  },
  {
    type: "multiple_choice",
    id: "4-mc-4",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint day = 3;\nswitch (day) {\n    case 1: System.out.print(\"Mon\");\n    case 2: System.out.print(\"Tue\");\n    case 3: System.out.print(\"Wed\");\n    case 4: System.out.print(\"Thu\");\n    default: System.out.print(\"Other\");\n}\n```",
    options: ["Wed", "WedThuOther", "WedThu", "Mon Tue Wed Thu Other"],
    correctIndexes: [1],
    explanation:
      "switch文で `break` を省略すると**フォールスルー**が発生し、一致したcaseから以降のすべてのcase（defaultを含む）が実行されます。`day` は 3 なので case 3 から始まり、\"Wed\", \"Thu\", \"Other\" が連続して出力されます。",
  },
  {
    type: "multiple_choice",
    id: "4-mc-5",
    question:
      "Java 14以降のswitch式について正しい記述はどれですか？（すべて選択）",
    options: [
      "アロー（->）を使うとフォールスルーが発生しない",
      "switch式は値を返すことができる",
      "yieldキーワードでブロック内から値を返せる",
      "switch式ではdefaultを省略できる（すべてのケースが網羅されている場合でも）",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "Java 14で正式導入されたswitch式では、`->` を使うとフォールスルーが起きません。switch式は値を返すことができ、ブロック内では `yield` で値を返します。switch式ではすべてのケースを網羅していない場合、`default` が必須です。enum等ですべてのケースが網羅されている場合は省略可能ですが、一般的には必要です。",
  },
  {
    type: "fill_in_blank",
    id: "4-fb-1",
    description:
      "三項演算子を使って、変数numが偶数なら\"偶数\"、奇数なら\"奇数\"を変数resultに代入するコードを完成させてください。",
    code: `int num = 10;
String result = num % 2 == 0 ____ "偶数" ____ "奇数";`,
    blanks: [
      { id: "b1", acceptedAnswers: ["?"] },
      { id: "b2", acceptedAnswers: [":"] },
    ],
    explanation:
      "三項演算子（条件演算子）は `条件 ? 真の値 : 偽の値` の形式で、if-else文を簡潔に書けます。`num % 2 == 0` が true なら \"偶数\" が、false なら \"奇数\" が result に代入されます。",
  },
  {
    type: "fill_in_blank",
    id: "4-fb-2",
    description:
      "switch式（Java 14以降）を使って、曜日に応じた文字列を返すコードを完成させてください。",
    code: `int day = 1;
String name = switch (day) {
    case 1 ____ "Monday";
    case 2 ____ "Tuesday";
    default ____ "Other";
};`,
    blanks: [
      { id: "b1", acceptedAnswers: ["->"] },
      { id: "b2", acceptedAnswers: ["->"] },
      { id: "b3", acceptedAnswers: ["->"] },
    ],
    explanation:
      "Java 14以降のswitch式では `->` アロー演算子を使ってフォールスルーなしのswitch式を書けます。各caseで値を返し、その値が変数に代入されます。`:` を使う従来形式とは異なり、break文が不要です。",
  },
  {
    type: "fill_in_blank",
    id: "4-fb-3",
    description:
      "if文の条件式でnull安全な文字列比較を行うコードを完成させてください。",
    code: `String name = "Java";
if ("Java".____(name)) {
    System.out.println("Match!");
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["equals"] },
    ],
    explanation:
      "文字列比較には `==` ではなく `equals()` メソッドを使います。リテラル側から呼び出す `\"Java\".equals(name)` のパターンは、name が null でも NullPointerException が発生しないため、null安全な書き方として推奨されます。",
  },
  {
    type: "code_writing",
    id: "4-cw-1",
    description:
      "整数変数 month（1〜12）の値に応じて、春（3〜5月）は\"Spring\"、夏（6〜8月）は\"Summer\"、秋（9〜11月）は\"Autumn\"、冬（12, 1, 2月）は\"Winter\"を出力するプログラムをswitch文で書いてください。",
    starterCode: `public class Season {
    public static void main(String[] args) {
        int month = 7;
        // ここにswitch文を書いてください

    }
}`,
    expectedOutput: "Summer",
    keywords: ["switch", "case", "break", "System.out.println"],
    sampleAnswer: `public class Season {
    public static void main(String[] args) {
        int month = 7;
        switch (month) {
            case 3: case 4: case 5:
                System.out.println("Spring");
                break;
            case 6: case 7: case 8:
                System.out.println("Summer");
                break;
            case 9: case 10: case 11:
                System.out.println("Autumn");
                break;
            case 12: case 1: case 2:
                System.out.println("Winter");
                break;
            default:
                System.out.println("Invalid month");
                break;
        }
    }
}`,
    explanation:
      "switch文では複数のcase句をまとめて同じ処理を適用できます（フォールスルーの活用）。各グループの最後に `break` を忘れないことが重要です。default句で不正な値への対応も行います。",
  },
  {
    type: "code_writing",
    id: "4-cw-2",
    description:
      "整数変数 score（0〜100）を受け取り、90以上は\"A\"、80以上は\"B\"、70以上は\"C\"、60以上は\"D\"、それ未満は\"F\"を出力するプログラムをif-else if文で書いてください。さらに、scoreが0未満または100を超える場合は\"Invalid\"と出力してください。",
    starterCode: `public class Grade {
    public static void main(String[] args) {
        int score = 85;
        // ここにif-else if文を書いてください

    }
}`,
    expectedOutput: "B",
    keywords: ["if", "else", "System.out.println"],
    sampleAnswer: `public class Grade {
    public static void main(String[] args) {
        int score = 85;
        if (score < 0 || score > 100) {
            System.out.println("Invalid");
        } else if (score >= 90) {
            System.out.println("A");
        } else if (score >= 80) {
            System.out.println("B");
        } else if (score >= 70) {
            System.out.println("C");
        } else if (score >= 60) {
            System.out.println("D");
        } else {
            System.out.println("F");
        }
    }
}`,
    explanation:
      "if-else if文では条件を上から順に評価し、最初にtrueになったブロックのみ実行します。範囲チェック（バリデーション）を最初に行うのが良い実践です。else if文により、条件が重複しないため、`score >= 80` は暗黙的に `score < 90` でもあります。",
  },
  // ===== ここから追加問題（15問） =====
  {
    type: "multiple_choice",
    id: "4-mc-6",
    question:
      "次のコードの出力結果は何ですか？\n```java\nboolean flag = true;\nif (flag = false) {\n    System.out.print(\"A\");\n} else {\n    System.out.print(\"B\");\n}\n```",
    options: ["A", "B", "コンパイルエラー", "実行時エラー"],
    correctIndexes: [1],
    explanation:
      "`flag = false` は代入式であり、比較(`==`)ではありません。代入式は代入された値（false）を返します。boolean型の場合、if文の条件として代入式が使えるためコンパイルエラーにはなりません。`flag = false` の結果は false なので \"B\" が出力されます。これはJava認定試験でよく出題される「代入と比較の混同」パターンです。",
  },
  {
    type: "multiple_choice",
    id: "4-mc-7",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint x = 10;\nif (x > 5 && ++x > 10) {\n    System.out.print(\"A\");\n}\nSystem.out.print(x);\n```",
    options: ["A11", "11", "A10", "10"],
    correctIndexes: [0],
    explanation:
      "`&&` は短絡評価（ショートサーキット）演算子です。左辺 `x > 5` が true なので、右辺 `++x > 10` も評価されます。`++x` で x は 11 になり、`11 > 10` は true です。条件全体が true なので \"A\" が出力され、その後 x の値 11 が出力されます。もし左辺が false なら右辺は評価されず、++x も実行されません。",
  },
  {
    type: "multiple_choice",
    id: "4-mc-8",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint x = 10;\nif (x < 5 && ++x > 10) {\n    System.out.print(\"A\");\n}\nSystem.out.print(x);\n```",
    options: ["A11", "11", "A10", "10"],
    correctIndexes: [3],
    explanation:
      "`&&` は短絡評価演算子のため、左辺 `x < 5` が false の場合、右辺は一切評価されません。したがって `++x` は実行されず、x は 10 のままです。if文の条件全体が false なので \"A\" も出力されず、結果は \"10\" のみです。`&`（非短絡）を使った場合は右辺も常に評価されます。",
  },
  {
    type: "multiple_choice",
    id: "4-mc-9",
    question:
      "次のコードについて正しいものはどれですか？\n```java\nfinal int SIZE = 5;\nint x = 3;\nswitch (x) {\n    case SIZE:\n        System.out.print(\"A\");\n        break;\n    case 3:\n        System.out.print(\"B\");\n        break;\n}\n```",
    options: [
      "\"A\"が出力される",
      "\"B\"が出力される",
      "コンパイルエラー（caseにfinal変数は使えない）",
      "コンパイルエラー（その他の理由）",
    ],
    correctIndexes: [1],
    explanation:
      "`final` で宣言され、コンパイル時に値が確定している変数（コンパイル時定数）はcase句に使用できます。`final int SIZE = 5` はコンパイル時定数なので問題ありません。x は 3 なので case 3 に一致し、\"B\" が出力されます。ただし、`final int SIZE; SIZE = 5;` のように後で代入する場合はコンパイル時定数にならずエラーになります。",
  },
  {
    type: "multiple_choice",
    id: "4-mc-10",
    question:
      "次のコードの出力結果は何ですか？\n```java\nString s = null;\nif (s != null && s.length() > 0) {\n    System.out.print(\"A\");\n} else {\n    System.out.print(\"B\");\n}\n```",
    options: ["A", "B", "NullPointerException", "コンパイルエラー"],
    correctIndexes: [1],
    explanation:
      "`&&` の短絡評価により、`s != null` が false の場合、`s.length() > 0` は評価されません。そのため NullPointerException は発生しません。これは null チェックの定番パターンです。もし `&` を使った場合は右辺も評価されるため NullPointerException が発生します。",
  },
  {
    type: "multiple_choice",
    id: "4-mc-11",
    question:
      "次のswitch式の出力結果は何ですか？（Java 14以降）\n```java\nint num = 2;\nString result = switch (num) {\n    case 1, 3, 5, 7, 9 -> \"奇数\";\n    case 2, 4, 6, 8, 10 -> \"偶数\";\n    default -> \"範囲外\";\n};\nSystem.out.println(result);\n```",
    options: ["奇数", "偶数", "範囲外", "コンパイルエラー"],
    correctIndexes: [1],
    explanation:
      "Java 14以降のswitch式では、1つのcaseに複数の値をカンマ区切りで指定できます。`case 2, 4, 6, 8, 10` は num が 2, 4, 6, 8, 10 のいずれかに一致する場合を表します。num は 2 なのでこのcaseに一致し、\"偶数\" が返されます。従来のswitch文で複数のcaseをまとめる `case 2: case 4:` よりも簡潔に書けます。",
  },
  {
    type: "multiple_choice",
    id: "4-mc-12",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint a = 5, b = 10;\nif (a > 3)\n    if (b > 15)\n        System.out.print(\"A\");\nelse\n    System.out.print(\"B\");\n```",
    options: ["A", "B", "何も出力されない", "コンパイルエラー"],
    correctIndexes: [1],
    explanation:
      "これは「ダングリングelse問題」です。インデントに惑わされがちですが、Java では else は最も近い if に結び付きます。つまり else は外側の `if (a > 3)` ではなく、内側の `if (b > 15)` に結び付きます。`a > 3` は true なので内側に進み、`b > 15` は false なので else 節の \"B\" が出力されます。波括弧を省略するとこのような混乱が起きるため、常に波括弧を付けることが推奨されます。",
  },
  {
    type: "multiple_choice",
    id: "4-mc-13",
    question:
      "次のコードの出力結果は何ですか？\n```java\nint x = 5;\nswitch (x) {\n    default:\n        System.out.print(\"D\");\n    case 1:\n        System.out.print(\"1\");\n        break;\n    case 2:\n        System.out.print(\"2\");\n}\n```",
    options: ["D", "D1", "D12", "コンパイルエラー"],
    correctIndexes: [1],
    explanation:
      "default句はswitch文の任意の位置に配置できます（先頭でも中間でも末尾でも）。x は 5 で、どのcaseにも一致しないため default から実行が始まります。\"D\" が出力された後、break がないため case 1 にフォールスルーし \"1\" が出力されます。case 1 に break があるためそこでswitch文を抜けます。結果は \"D1\" です。",
  },
  {
    type: "fill_in_blank",
    id: "4-fb-4",
    description:
      "switch式のブロック形式で yield を使って値を返すコードを完成させてください。（Java 14以降）",
    code: `int day = 7;
String type = switch (day) {
    case 1, 2, 3, 4, 5 -> "平日";
    case 6, 7 -> {
        String msg = "週末";
        ____ msg;
    }
    default -> "不正";
};`,
    blanks: [
      { id: "b1", acceptedAnswers: ["yield"] },
    ],
    explanation:
      "switch式でアロー(`->`)の後にブロック `{}` を使う場合、`return` ではなく `yield` キーワードで値を返します。`yield` はJava 13でプレビュー、Java 14で正式導入されました。ブロック内で複雑な処理を行った後に値を返す場合に使います。",
  },
  {
    type: "fill_in_blank",
    id: "4-fb-5",
    description:
      "論理演算子を使って、変数ageが18以上かつ65未満の場合に\"対象\"と表示するif文を完成させてください。",
    code: `int age = 30;
if (age >= 18 ____ age < 65) {
    System.out.println("対象");
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["&&"] },
    ],
    explanation:
      "`&&` は論理AND演算子で、両方の条件がtrueの場合にのみ全体がtrueになります。短絡評価により、左辺がfalseの場合は右辺を評価しません。`&` も使えますが、短絡評価が行われないため、通常は `&&` を使います。",
  },
  {
    type: "fill_in_blank",
    id: "4-fb-6",
    description:
      "ネストした三項演算子を使って、数値の符号を判定するコードを完成させてください。正なら\"positive\"、負なら\"negative\"、0なら\"zero\"を返します。",
    code: `int num = -5;
String sign = num > 0 ? "positive" ____ num < 0 ? "negative" ____ "zero";`,
    blanks: [
      { id: "b1", acceptedAnswers: [":"] },
      { id: "b2", acceptedAnswers: [":"] },
    ],
    explanation:
      "三項演算子はネスト（入れ子）にすることができます。外側の三項演算子の偽の値として内側の三項演算子を使います。`num > 0 ? \"positive\" : (num < 0 ? \"negative\" : \"zero\")` と等価です。ただし、可読性が低下するため、3つ以上のネストは避けてif-else文を使うのが推奨されます。",
  },
  {
    type: "fill_in_blank",
    id: "4-fb-7",
    description:
      "instanceof演算子を使って、変数objがString型かどうかを判定するコードを完成させてください。",
    code: `Object obj = "Hello";
if (obj ____ String) {
    System.out.println("文字列です");
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["instanceof"] },
    ],
    explanation:
      "`instanceof` 演算子はオブジェクトが特定の型のインスタンスかどうかを判定します。`obj instanceof String` は obj が String 型（またはそのサブクラス）の場合に true を返します。null に対しては常に false を返します。Java 16 以降では `obj instanceof String s` のようにパターンマッチングも使えます。",
  },
  {
    type: "code_writing",
    id: "4-cw-3",
    description:
      "Java 14以降のswitch式を使って、整数変数dayOfWeek（1=月曜〜7=日曜）に対して、平日（1〜5）は\"Weekday\"、土曜（6）は\"Saturday\"、日曜（7）は\"Sunday\"を変数resultに代入し出力するプログラムを書いてください。switch式のアロー構文を使用してください。",
    starterCode: `public class DayType {
    public static void main(String[] args) {
        int dayOfWeek = 6;
        // ここにswitch式を書いてください

    }
}`,
    expectedOutput: "Saturday",
    keywords: ["switch", "->", "case", "default"],
    sampleAnswer: `public class DayType {
    public static void main(String[] args) {
        int dayOfWeek = 6;
        String result = switch (dayOfWeek) {
            case 1, 2, 3, 4, 5 -> "Weekday";
            case 6 -> "Saturday";
            case 7 -> "Sunday";
            default -> "Invalid";
        };
        System.out.println(result);
    }
}`,
    explanation:
      "switch式はアロー構文(`->`)を使うとフォールスルーが発生せず、breakも不要です。カンマ区切りで複数のcase値をまとめられます。switch式を変数に代入する場合はセミコロン(`;`)が必要です。すべての可能な値が網羅されていない場合は default が必須です。",
  },
  {
    type: "code_writing",
    id: "4-cw-4",
    description:
      "BMI（体格指数）を計算し、以下の基準で判定結果を出力するプログラムを書いてください。\n- 18.5未満：\"低体重\"\n- 18.5以上25.0未満：\"普通体重\"\n- 25.0以上30.0未満：\"肥満(1度)\"\n- 30.0以上：\"肥満(2度以上)\"\n\n体重(kg)と身長(m)は変数として定義済みです。BMI = weight / (height * height) で計算します。",
    starterCode: `public class BMI {
    public static void main(String[] args) {
        double weight = 70.0;
        double height = 1.75;
        // ここにBMI計算と判定を書いてください

    }
}`,
    expectedOutput: "普通体重",
    keywords: ["if", "else", "double"],
    sampleAnswer: `public class BMI {
    public static void main(String[] args) {
        double weight = 70.0;
        double height = 1.75;
        double bmi = weight / (height * height);
        if (bmi < 18.5) {
            System.out.println("低体重");
        } else if (bmi < 25.0) {
            System.out.println("普通体重");
        } else if (bmi < 30.0) {
            System.out.println("肥満(1度)");
        } else {
            System.out.println("肥満(2度以上)");
        }
    }
}`,
    explanation:
      "double型の比較では `>=` や `<` を使います。if-else if構造では、前の条件が false の場合のみ次の条件が評価されるため、暗黙的に下限が保証されます。例えば `bmi < 25.0` の条件に到達する時点で `bmi >= 18.5` が保証されています。浮動小数点数の計算では微小な誤差が生じることに注意が必要です。",
  },
  {
    type: "code_writing",
    id: "4-cw-5",
    description:
      "文字(char)変数cが大文字アルファベット・小文字アルファベット・数字・その他のどれであるかを判定して出力するプログラムをif-else if文で書いてください。Characterクラスのメソッドは使わず、文字の範囲比較で判定してください。\n- 'A'〜'Z'：\"大文字\"\n- 'a'〜'z'：\"小文字\"\n- '0'〜'9'：\"数字\"\n- それ以外：\"その他\"",
    starterCode: `public class CharType {
    public static void main(String[] args) {
        char c = '7';
        // ここにif-else if文を書いてください

    }
}`,
    expectedOutput: "数字",
    keywords: ["if", "else", "char", ">=", "<="],
    sampleAnswer: `public class CharType {
    public static void main(String[] args) {
        char c = '7';
        if (c >= 'A' && c <= 'Z') {
            System.out.println("大文字");
        } else if (c >= 'a' && c <= 'z') {
            System.out.println("小文字");
        } else if (c >= '0' && c <= '9') {
            System.out.println("数字");
        } else {
            System.out.println("その他");
        }
    }
}`,
    explanation:
      "char型は内部的にUnicodeの数値として扱われるため、`>=` や `<=` で範囲比較ができます。ASCIIコードでは 'A'(65)〜'Z'(90)、'a'(97)〜'z'(122)、'0'(48)〜'9'(57) が連続しています。この性質を利用して、文字リテラルを直接比較演算子で比較できます。実務では `Character.isUpperCase()` などの標準ライブラリを使うのが推奨です。",
  },
];
