import { Chapter } from "@/types/lesson";

export const chapter8: Chapter = {
  id: 8,
  title: "クラスとオブジェクト基礎",
  phase: 1,
  description: "オブジェクト指向の第一歩",
  sections: [
    {
      id: "8-1",
      title: "クラスの定義とオブジェクト生成",
      content: `## クラスの定義とオブジェクト生成

クラスはオブジェクトの設計図です。フィールド（データ）とメソッド（処理）をまとめます。

\`\`\`java
public class Dog {
    // フィールド（属性）
    String name;
    int age;

    // メソッド（振る舞い）
    void bark() {
        System.out.println(name + "がワンと吠えた！");
    }
}
\`\`\`

### オブジェクトの生成

\`\`\`java
public class Main {
    public static void main(String[] args) {
        // new キーワードでオブジェクト生成
        Dog dog1 = new Dog();
        dog1.name = "ポチ";
        dog1.age = 3;
        dog1.bark();  // ポチがワンと吠えた！

        Dog dog2 = new Dog();
        dog2.name = "タロウ";
        dog2.age = 5;
        dog2.bark();  // タロウがワンと吠えた！
    }
}
\`\`\`

各オブジェクトは独立したフィールド値を持ちます。\`dog1\` と \`dog2\` は別々のオブジェクトです。`
    },
    {
      id: "8-2",
      title: "フィールドとメソッド",
      content: `## フィールドとメソッド

### インスタンス変数とクラス変数

\`\`\`java
public class Student {
    // インスタンス変数（オブジェクトごとに異なる）
    String name;
    int score;

    // クラス変数（全オブジェクトで共有）
    static int count = 0;

    void display() {
        System.out.println(name + ": " + score + "点");
    }

    static int getCount() {
        return count;
    }
}
\`\`\`

### フィールドの初期値

インスタンス変数は宣言時にデフォルト値で初期化されます。

| 型 | デフォルト値 |
|---|---|
| int, long等 | 0 |
| double, float | 0.0 |
| boolean | false |
| 参照型 | null |

\`\`\`java
public class Defaults {
    int num;        // 0
    String text;    // null
    boolean flag;   // false

    void show() {
        System.out.println(num);   // 0
        System.out.println(text);  // null
        System.out.println(flag);  // false
    }
}
\`\`\`

> **注意**: ローカル変数（メソッド内の変数）にはデフォルト値がなく、初期化しないと使用できません。`
    },
    {
      id: "8-3",
      title: "コンストラクタ",
      content: `## コンストラクタ

コンストラクタはオブジェクト生成時に自動的に呼ばれる特別なメソッドです。

\`\`\`java
public class Person {
    String name;
    int age;

    // コンストラクタ（クラス名と同じ、戻り値なし）
    Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    void introduce() {
        System.out.println("私は" + name + "、" + age + "歳です。");
    }
}

// 使用例
Person p = new Person("太郎", 25);
p.introduce();  // 私は太郎、25歳です。
\`\`\`

### デフォルトコンストラクタ

コンストラクタを1つも定義しない場合、コンパイラが引数なしのデフォルトコンストラクタを自動生成します。

\`\`\`java
public class Empty {
    // コンストラクタを書かない → デフォルトコンストラクタが生成
}

Empty e = new Empty();  // OK
\`\`\`

### コンストラクタのオーバーロード

\`\`\`java
public class Book {
    String title;
    String author;
    int pages;

    Book(String title) {
        this(title, "不明", 0);  // 別のコンストラクタを呼ぶ
    }

    Book(String title, String author, int pages) {
        this.title = title;
        this.author = author;
        this.pages = pages;
    }
}
\`\`\`

> **注意**: \`this()\` によるコンストラクタの呼び出しはコンストラクタの**最初の行**でなければなりません。`
    },
    {
      id: "8-4",
      title: "thisキーワード",
      content: `## thisキーワード

\`this\` は現在のオブジェクト自身への参照です。

### フィールドとパラメータの区別

\`\`\`java
public class Point {
    int x, y;

    Point(int x, int y) {
        this.x = x;  // this.x はフィールド、x はパラメータ
        this.y = y;
    }

    void move(int dx, int dy) {
        this.x += dx;
        this.y += dy;
    }

    void print() {
        System.out.println("(" + this.x + ", " + this.y + ")");
    }
}
\`\`\`

### メソッドチェーン

\`this\` を返すことでメソッドチェーンを実現できます。

\`\`\`java
public class Builder {
    String name = "";
    int age = 0;

    Builder setName(String name) {
        this.name = name;
        return this;
    }

    Builder setAge(int age) {
        this.age = age;
        return this;
    }

    void print() {
        System.out.println(name + " (" + age + ")");
    }
}

// メソッドチェーン
new Builder().setName("太郎").setAge(25).print();
// 太郎 (25)
\`\`\``
    },
    {
      id: "8-5",
      title: "アクセス修飾子とカプセル化",
      content: `## アクセス修飾子とカプセル化

### 4つのアクセス修飾子

| 修飾子 | 同一クラス | 同一パッケージ | サブクラス | その他 |
|--------|:---:|:---:|:---:|:---:|
| public | ○ | ○ | ○ | ○ |
| protected | ○ | ○ | ○ | × |
| (なし/package-private) | ○ | ○ | × | × |
| private | ○ | × | × | × |

### カプセル化

フィールドを \`private\` にし、getter/setter でアクセスを制御するパターンです。

\`\`\`java
public class BankAccount {
    private String owner;
    private double balance;

    public BankAccount(String owner, double balance) {
        this.owner = owner;
        this.balance = balance;
    }

    // Getter
    public String getOwner() {
        return owner;
    }

    public double getBalance() {
        return balance;
    }

    // Setter（バリデーション付き）
    public void deposit(double amount) {
        if (amount > 0) {
            this.balance += amount;
        }
    }

    public boolean withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            this.balance -= amount;
            return true;
        }
        return false;
    }
}
\`\`\`

\`\`\`java
BankAccount account = new BankAccount("太郎", 1000);
account.deposit(500);
System.out.println(account.getBalance());  // 1500.0

// account.balance = -100;  // コンパイルエラー（private）
\`\`\`

カプセル化の利点:
- **データの保護**: 不正な値の設定を防ぐ
- **実装の隠蔽**: 内部構造を変更しても外部に影響しない
- **バリデーション**: setter でデータの妥当性を検証できる`
    }
  ]
};
