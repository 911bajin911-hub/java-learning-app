import { Exercise } from "@/types/exercise";

export const chapter18Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "18-mc-1",
    question: "enum型のコンストラクタのアクセス修飾子として正しいものはどれですか？",
    options: ["public", "protected", "private（暗黙的）", "package-private のみ"],
    correctIndexes: [2],
    explanation: "enumのコンストラクタは暗黙的にprivateです。外部からnewでインスタンスを作成することはできません。",
  },
  {
    type: "multiple_choice",
    id: "18-mc-2",
    question: "次のうち、enum型について正しいものをすべて選びなさい。",
    options: [
      "enumはインターフェースを実装できる",
      "enumは他のクラスを継承できる",
      "enumにはメソッドを定義できる",
      "enumの定数ごとに異なる振る舞いを定義できる",
    ],
    correctIndexes: [0, 2, 3],
    explanation: "enumは暗黙的にjava.lang.Enumを継承しているため、他のクラスを継承することはできません。ただし、インターフェースの実装、メソッド定義、定数ごとのメソッドオーバーライドは可能です。",
  },
  {
    type: "fill_in_blank",
    id: "18-fb-1",
    description: "enum型の全定数を配列で取得するメソッドを完成させてください。",
    code: `Season[] seasons = Season.____();`,
    blanks: [{ id: "b1", acceptedAnswers: ["values"] }],
    explanation: "`values()` メソッドはenum型のすべての定数を宣言順の配列で返します。コンパイラが自動生成するメソッドです。",
  },
  {
    type: "multiple_choice",
    id: "18-mc-3",
    question: "record について正しいものをすべて選びなさい。",
    options: [
      "recordは暗黙的にfinalである",
      "recordのフィールドは暗黙的にfinalである",
      "recordは他のクラスを継承できる",
      "recordはインターフェースを実装できる",
    ],
    correctIndexes: [0, 1, 3],
    explanation: "recordは暗黙的にfinalで、フィールドも暗黙的にfinalです。java.lang.Recordを暗黙的に継承しているため他のクラスは継承できませんが、インターフェースは実装可能です。",
  },
  {
    type: "fill_in_blank",
    id: "18-fb-2",
    description: "recordクラスを定義してください。名前(String)と年齢(int)を持つPersonレコードです。",
    code: `public ____ Person(String name, int age) {}`,
    blanks: [{ id: "b1", acceptedAnswers: ["record"] }],
    explanation: "`record` キーワードでレコードクラスを宣言します。コンストラクタ、アクセサ、equals、hashCode、toStringが自動生成されます。",
  },
  {
    type: "multiple_choice",
    id: "18-mc-4",
    question: "sealed classの許可されたサブクラスに使えるキーワードはどれですか？（すべて選択）",
    options: ["final", "sealed", "non-sealed", "abstract"],
    correctIndexes: [0, 1, 2],
    explanation: "sealedクラスのサブクラスは、final（それ以上の継承を禁止）、sealed（さらに制限付きで継承を許可）、non-sealed（制限なく継承を許可）のいずれかでなければなりません。",
  },
  {
    type: "code_writing",
    id: "18-cw-1",
    description: "曜日を表すenum型 DayOfWeek を作成してください。各曜日に日本語名(String)を持たせ、getJapaneseName() メソッドを実装してください。",
    starterCode: `public enum DayOfWeek {
    // ここにコードを書いてください
}`,
    keywords: ["enum", "DayOfWeek", "String", "getJapaneseName"],
    sampleAnswer: `public enum DayOfWeek {
    MONDAY("月曜日"),
    TUESDAY("火曜日"),
    WEDNESDAY("水曜日"),
    THURSDAY("木曜日"),
    FRIDAY("金曜日"),
    SATURDAY("土曜日"),
    SUNDAY("日曜日");

    private final String japaneseName;

    DayOfWeek(String japaneseName) {
        this.japaneseName = japaneseName;
    }

    public String getJapaneseName() {
        return japaneseName;
    }
}`,
    explanation: "enumにフィールドとコンストラクタを持たせることで、各定数に関連データを付与できます。コンストラクタは暗黙的にprivateです。",
  },
  {
    type: "fill_in_blank",
    id: "18-fb-3",
    description: "sealed classを定義してください。CircleとRectangleのみが継承できるShapeクラスです。",
    code: `public ____ class Shape ____ Circle, Rectangle {
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["sealed"] },
      { id: "b2", acceptedAnswers: ["permits"] },
    ],
    explanation: "`sealed` キーワードでクラスを宣言し、`permits` で許可するサブクラスを列挙します。リストにないクラスはShapeを継承できません。",
  },
  {
    type: "code_writing",
    id: "18-cw-2",
    description: "Pointレコード（int x, int y）を定義し、原点からの距離を返す distance() メソッドを追加してください。Math.sqrt と Math.pow を使用してください。",
    starterCode: `// ここにrecordを定義してください`,
    keywords: ["record", "Point", "distance", "Math.sqrt"],
    sampleAnswer: `public record Point(int x, int y) {
    public double distance() {
        return Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2));
    }
}`,
    explanation: "recordにはカスタムメソッドを追加できます。アクセサはx()、y()として自動生成され、メソッド内で直接フィールド名を使えます。",
  },
  {
    type: "multiple_choice",
    id: "18-mc-5",
    question: "次のコードの出力は何ですか？\n```java\nenum Color { RED, GREEN, BLUE }\nSystem.out.println(Color.GREEN.ordinal());\n```",
    options: ["0", "1", "2", "GREEN"],
    correctIndexes: [1],
    explanation: "`ordinal()` は宣言順の0始まりのインデックスを返します。RED=0, GREEN=1, BLUE=2 です。",
  },
  // ---- 以下、追加問題 ----
  {
    type: "multiple_choice",
    id: "18-mc-6",
    question: "次のコードはコンパイルできますか？\n```java\nenum Status {\n    ACTIVE, INACTIVE;\n    public Status() { }\n}\n```",
    options: [
      "コンパイルできる",
      "コンパイルエラー：enumのコンストラクタにpublicは使用できない",
      "コンパイルできるが、実行時にエラーが発生する",
      "コンパイルエラー：enumにコンストラクタを定義できない",
    ],
    correctIndexes: [1],
    explanation: "enumのコンストラクタは暗黙的にprivateであり、明示的にpublicやprotectedを指定するとコンパイルエラーになります。privateを明示するか、アクセス修飾子を省略する必要があります。",
  },
  {
    type: "multiple_choice",
    id: "18-mc-7",
    question: "次のコードの出力結果はどれですか？\n```java\nenum Planet {\n    MERCURY(3.303e+23), VENUS(4.869e+24), EARTH(5.976e+24);\n    private final double mass;\n    Planet(double mass) { this.mass = mass; }\n    public double getMass() { return mass; }\n}\nSystem.out.println(Planet.valueOf(\"EARTH\").getMass());\n```",
    options: [
      "5.976E24",
      "EARTH",
      "IllegalArgumentException が発生する",
      "コンパイルエラー",
    ],
    correctIndexes: [0],
    explanation: "valueOf(String) メソッドは文字列に一致するenum定数を返します。\"EARTH\" に対応する Planet.EARTH が返され、getMass() によって質量が出力されます。一致する定数がない場合は IllegalArgumentException がスローされます。",
  },
  {
    type: "multiple_choice",
    id: "18-mc-8",
    question: "enum型でabstractメソッドを定義した場合、どうなりますか？",
    options: [
      "コンパイルエラーになる。enumにabstractメソッドは定義できない",
      "すべての定数で実装する必要がある",
      "実装しなくてもコンパイルは通る",
      "abstract修飾子は無視される",
    ],
    correctIndexes: [1],
    explanation: "enumにabstractメソッドを定義することは可能ですが、すべてのenum定数でそのメソッドを実装（オーバーライド）しなければコンパイルエラーになります。これにより定数ごとに異なる振る舞いを強制できます。",
  },
  {
    type: "multiple_choice",
    id: "18-mc-9",
    question: "次のコードの出力結果はどれですか？\n```java\nenum Season { SPRING, SUMMER, AUTUMN, WINTER }\nSeason s1 = Season.SPRING;\nSeason s2 = Season.valueOf(\"SPRING\");\nSystem.out.println(s1 == s2);\nSystem.out.println(s1.equals(s2));\n```",
    options: [
      "true\\ntrue",
      "false\\ntrue",
      "true\\nfalse",
      "false\\nfalse",
    ],
    correctIndexes: [0],
    explanation: "enum定数はシングルトンであるため、同じ名前のenum定数は常に同一のオブジェクトを参照します。valueOf()で取得しても同じインスタンスが返されるため、==もequals()もtrueを返します。enumの比較には==を使用することが推奨されます（NullPointerExceptionを回避できるため）。",
  },
  {
    type: "multiple_choice",
    id: "18-mc-10",
    question: "recordのコンパクトコンストラクタについて正しいものをすべて選びなさい。",
    options: [
      "パラメータリストを記述しない",
      "フィールドへの代入は自動的に行われる",
      "バリデーションロジックを追加できる",
      "戻り値を持つことができる",
    ],
    correctIndexes: [0, 1, 2],
    explanation: "コンパクトコンストラクタはパラメータリストを省略した形式で記述します。フィールドへの代入（this.name = name等）は自動的に行われるため記述不要です。主にバリデーションや値の正規化に使用されます。コンストラクタなので戻り値は持てません。",
  },
  {
    type: "multiple_choice",
    id: "18-mc-11",
    question: "次のrecordのコードはコンパイルできますか？\n```java\npublic record Employee(String name, int age) {\n    private String department;\n}\n```",
    options: [
      "コンパイルできる",
      "コンパイルエラー：recordにインスタンスフィールドを追加できない",
      "コンパイルできるが、departmentはnullになる",
      "コンパイルエラー：recordにprivateフィールドは定義できない",
    ],
    correctIndexes: [1],
    explanation: "recordはヘッダーで宣言されたコンポーネント以外のインスタンスフィールドを追加できません。ただし、staticフィールドは追加可能です。recordの不変性（イミュータビリティ）を保証するための制約です。",
  },
  {
    type: "multiple_choice",
    id: "18-mc-12",
    question: "sealed interfaceに関して正しいものをすべて選びなさい。",
    options: [
      "sealed interfaceを宣言できる",
      "permitsで許可する実装クラスまたはサブインターフェースを指定できる",
      "sealed interfaceの実装クラスはfinal、sealed、non-sealedのいずれかでなければならない",
      "sealed interfaceは同じモジュール内でしか使えない",
    ],
    correctIndexes: [0, 1, 2],
    explanation: "sealed修飾子はインターフェースにも使用できます。permits句で許可する型を指定し、その型はfinal、sealed、non-sealedのいずれかで宣言する必要があります。同一モジュールに限定されるわけではなく、同一パッケージまたはpermitsで明示的に指定された型に制限されます。",
  },
  {
    type: "multiple_choice",
    id: "18-mc-13",
    question: "次のコードの出力結果はどれですか？\n```java\nenum Direction {\n    NORTH, SOUTH, EAST, WEST;\n    public String toString() {\n        return name().charAt(0) + name().substring(1).toLowerCase();\n    }\n}\nSystem.out.println(Direction.NORTH);\nSystem.out.println(Direction.NORTH.name());\n```",
    options: [
      "North\\nNORTH",
      "NORTH\\nNORTH",
      "North\\nNorth",
      "NORTH\\nNorth",
    ],
    correctIndexes: [0],
    explanation: "toString()をオーバーライドすると、System.out.println()での出力が変わります。しかし、name()メソッドはfinalであり、常に宣言時の定数名をそのまま返します。toString()はオーバーライド可能ですが、name()はオーバーライドできません。",
  },
  {
    type: "fill_in_blank",
    id: "18-fb-4",
    description: "文字列からenum定数を取得するコードを完成させてください。",
    code: `enum Fruit { APPLE, BANANA, CHERRY }
Fruit f = Fruit.____("BANANA");
System.out.println(f); // BANANA`,
    blanks: [{ id: "b1", acceptedAnswers: ["valueOf"] }],
    explanation: "valueOf(String) メソッドは指定された文字列と一致するenum定数を返します。大文字小文字は区別されます。一致する定数がない場合は IllegalArgumentException がスローされます。",
  },
  {
    type: "fill_in_blank",
    id: "18-fb-5",
    description: "recordのコンパクトコンストラクタでバリデーションを行うコードを完成させてください。",
    code: `public record Age(int value) {
    public ____ {
        if (value < 0 || value > 150) {
            throw new IllegalArgumentException("不正な年齢: " + value);
        }
    }
}`,
    blanks: [{ id: "b1", acceptedAnswers: ["Age"] }],
    explanation: "コンパクトコンストラクタはレコード名のみで宣言し、パラメータリストを省略します。フィールドへの代入（this.value = value）はコンパクトコンストラクタの末尾に自動的に挿入されます。バリデーションや正規化のロジックを記述する場所として最適です。",
  },
  {
    type: "fill_in_blank",
    id: "18-fb-6",
    description: "enum定数をswitch式で使用するコードを完成させてください。（Java 14以降のswitch式）",
    code: `enum TrafficLight { RED, YELLOW, GREEN }
TrafficLight light = TrafficLight.RED;
String action = ____ (light) {
    case RED ____ "停止";
    case YELLOW ____ "注意";
    case GREEN ____ "進行";
};`,
    blanks: [
      { id: "b1", acceptedAnswers: ["switch"] },
      { id: "b2", acceptedAnswers: ["->"] },
      { id: "b3", acceptedAnswers: ["->"] },
      { id: "b4", acceptedAnswers: ["->"] },
    ],
    explanation: "Java 14以降のswitch式（switch expression）では、-> を使用してケースごとの値を返せます。enum型の場合、すべての定数を網羅していればdefault節は不要です。switch式は値を返すため変数に代入できます。",
  },
  {
    type: "fill_in_blank",
    id: "18-fb-7",
    description: "sealed classのサブクラスを定義してください。Shapeのサブクラスで、これ以上の継承を許可しないCircleクラスです。",
    code: `public sealed class Shape permits Circle, Rectangle {}
public ____ class Circle ____ Shape {
    private double radius;
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["final"] },
      { id: "b2", acceptedAnswers: ["extends"] },
    ],
    explanation: "sealed classのサブクラスはfinal、sealed、non-sealedのいずれかを指定する必要があります。finalを指定すると、Circleクラスをこれ以上継承することはできません。通常のクラス継承と同様にextendsキーワードを使います。",
  },
  {
    type: "code_writing",
    id: "18-cw-3",
    description: "計算機の操作を表すenum型 Operation を作成してください。PLUS, MINUS, MULTIPLY, DIVIDE の4つの定数を持ち、それぞれにabstractメソッド apply(double x, double y) を実装させてください。DIVIDEではゼロ除算チェックを行い、ArithmeticExceptionをスローしてください。",
    starterCode: `public enum Operation {
    // ここにコードを書いてください
}`,
    keywords: ["enum", "abstract", "apply", "double", "ArithmeticException"],
    sampleAnswer: `public enum Operation {
    PLUS {
        public double apply(double x, double y) { return x + y; }
    },
    MINUS {
        public double apply(double x, double y) { return x - y; }
    },
    MULTIPLY {
        public double apply(double x, double y) { return x * y; }
    },
    DIVIDE {
        public double apply(double x, double y) {
            if (y == 0) throw new ArithmeticException("ゼロ除算");
            return x / y;
        }
    };

    public abstract double apply(double x, double y);
}`,
    explanation: "enumにabstractメソッドを定義すると、すべての定数でその実装を強制できます。各定数の匿名クラスボディ内でメソッドを実装します。これは Strategy パターンの一種であり、定数ごとに異なるロジックを持たせる強力な手法です。",
  },
  {
    type: "code_writing",
    id: "18-cw-4",
    description: "sealed interfaceとrecordを組み合わせて、JSONの値を表す型階層を作成してください。sealed interface JsonValue を定義し、その実装としてrecord JsonString(String value)、record JsonNumber(double value)、record JsonBool(boolean value)、record JsonNull() を作成してください。JsonValueにString toJson() メソッドを定義し、各recordで実装してください。",
    starterCode: `// ここに型階層を定義してください`,
    keywords: ["sealed", "interface", "record", "permits", "implements"],
    sampleAnswer: `public sealed interface JsonValue permits JsonString, JsonNumber, JsonBool, JsonNull {
    String toJson();
}

public record JsonString(String value) implements JsonValue {
    public String toJson() { return "\"" + value + "\""; }
}

public record JsonNumber(double value) implements JsonValue {
    public String toJson() { return String.valueOf(value); }
}

public record JsonBool(boolean value) implements JsonValue {
    public String toJson() { return String.valueOf(value); }
}

public record JsonNull() implements JsonValue {
    public String toJson() { return "null"; }
}`,
    explanation: "sealed interfaceとrecordを組み合わせることで、代数的データ型（Algebraic Data Type）のような型安全な階層を作成できます。recordは暗黙的にfinalなので、sealed interfaceの実装として適しています。この組み合わせはパターンマッチング（switch式）と特に相性が良いです。",
  },
  {
    type: "code_writing",
    id: "18-cw-5",
    description: "EnumSetとEnumMapを使用するコードを書いてください。Permission enum（READ, WRITE, EXECUTE, DELETE）を定義し、EnumSet で管理者権限セット（全権限）とゲスト権限セット（READのみ）を作成してください。さらにEnumMapで各権限の日本語説明を格納し、管理者権限の一覧を日本語で表示してください。",
    starterCode: `import java.util.*;

// ここにコードを書いてください`,
    keywords: ["EnumSet", "EnumMap", "allOf", "of", "forEach"],
    sampleAnswer: `import java.util.*;

public enum Permission { READ, WRITE, EXECUTE, DELETE }

class PermissionDemo {
    public static void main(String[] args) {
        EnumSet<Permission> adminPerms = EnumSet.allOf(Permission.class);
        EnumSet<Permission> guestPerms = EnumSet.of(Permission.READ);

        EnumMap<Permission, String> descriptions = new EnumMap<>(Permission.class);
        descriptions.put(Permission.READ, "読み取り");
        descriptions.put(Permission.WRITE, "書き込み");
        descriptions.put(Permission.EXECUTE, "実行");
        descriptions.put(Permission.DELETE, "削除");

        System.out.println("管理者権限:");
        adminPerms.forEach(p -> System.out.println("  " + descriptions.get(p)));

        System.out.println("ゲスト権限:");
        guestPerms.forEach(p -> System.out.println("  " + descriptions.get(p)));
    }
}`,
    explanation: "EnumSetはenum専用の高性能なSetの実装で、内部的にビットベクトルを使用します。EnumSet.allOf()で全定数、EnumSet.of()で指定定数のセットを作成します。EnumMapはenum型のキーに特化したMapで、配列ベースのため高速です。enum型を使う場合はHashSetやHashMapよりもこれらを使うべきです。",
  },
];
