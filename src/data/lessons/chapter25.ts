import { Chapter } from "@/types/lesson";

export const chapter25: Chapter = {
  id: 25,
  title: "アノテーションとリフレクション",
  phase: 3,
  description: "メタプログラミング技法",
  sections: [
    {
      id: "25-1",
      title: "アノテーションの基本",
      content: `## アノテーションの基本

アノテーションはコードにメタデータを付与する仕組みです。

\`\`\`java
// メソッドにアノテーション
@Override
public String toString() {
    return "MyClass";
}

@Deprecated
public void oldMethod() {
    // 非推奨メソッド
}

@SuppressWarnings("unchecked")
public void warningMethod() {
    List list = new ArrayList();
}
\`\`\`

アノテーションの用途:
- **コンパイラへの指示** (@Override, @SuppressWarnings)
- **コンパイル時処理** (コード生成)
- **実行時処理** (フレームワークが利用)`
    },
    {
      id: "25-2",
      title: "標準アノテーション",
      content: `## 標準アノテーション

### よく使うアノテーション

| アノテーション | 用途 |
|---|---|
| @Override | メソッドオーバーライドの明示 |
| @Deprecated | 非推奨の宣言 |
| @SuppressWarnings | 警告の抑制 |
| @FunctionalInterface | 関数型インターフェースの宣言 |
| @SafeVarargs | 可変長引数の型安全性保証 |

\`\`\`java
@Deprecated(since = "11", forRemoval = true)
public void legacyMethod() { }

@FunctionalInterface
interface Converter<F, T> {
    T convert(F from);
}

@SafeVarargs
static <T> void printAll(T... items) {
    for (T item : items) {
        System.out.println(item);
    }
}
\`\`\`

### メタアノテーション

アノテーション自体に付けるアノテーションです。

| メタアノテーション | 説明 |
|---|---|
| @Target | 適用対象（METHOD, FIELD, TYPE等） |
| @Retention | 保持期間（SOURCE, CLASS, RUNTIME） |
| @Documented | Javadocに含める |
| @Inherited | サブクラスに継承 |
| @Repeatable | 同じ要素に複数回使用可能 |`
    },
    {
      id: "25-3",
      title: "カスタムアノテーション",
      content: `## カスタムアノテーション

\`\`\`java
import java.lang.annotation.*;

@Target(ElementType.METHOD)
@Retention(RetentionPolicy.RUNTIME)
public @interface Test {
    String value() default "";
    int timeout() default 0;
}

// 使用
class MyTests {
    @Test("ユーザー作成テスト")
    void testCreateUser() { }

    @Test(value = "タイムアウトテスト", timeout = 5000)
    void testWithTimeout() { }
}
\`\`\`

### 繰り返しアノテーション

\`\`\`java
@Repeatable(Schedules.class)
@interface Schedule {
    String dayOfWeek();
}

@interface Schedules {
    Schedule[] value();
}

@Schedule(dayOfWeek = "Mon")
@Schedule(dayOfWeek = "Wed")
@Schedule(dayOfWeek = "Fri")
class WeeklyTask { }
\`\`\``
    },
    {
      id: "25-4",
      title: "リフレクションAPIの基本",
      content: `## リフレクションAPIの基本

実行時にクラスの構造を調べたり操作したりできます。

\`\`\`java
import java.lang.reflect.*;

class Person {
    private String name;
    public int age;

    public Person(String name, int age) {
        this.name = name;
        this.age = age;
    }

    private String getSecret() { return "secret"; }
    public String greet() { return "Hello, " + name; }
}

// Class オブジェクトの取得
Class<?> clazz = Person.class;
// or: Class.forName("Person")
// or: person.getClass()

// フィールド情報
Field[] fields = clazz.getDeclaredFields();
for (Field f : fields) {
    System.out.println(f.getName() + ": " + f.getType().getSimpleName());
}
// name: String
// age: int

// メソッド情報
Method[] methods = clazz.getDeclaredMethods();
for (Method m : methods) {
    System.out.println(m.getName() + " -> " + m.getReturnType().getSimpleName());
}
\`\`\``
    },
    {
      id: "25-5",
      title: "リフレクションの応用",
      content: `## リフレクションの応用

### private フィールドへのアクセス

\`\`\`java
Person person = new Person("太郎", 25);

Field nameField = Person.class.getDeclaredField("name");
nameField.setAccessible(true);  // private でもアクセス可能に

String name = (String) nameField.get(person);
System.out.println(name);  // 太郎

nameField.set(person, "花子");
System.out.println(person.greet());  // Hello, 花子
\`\`\`

### メソッドの動的呼び出し

\`\`\`java
Method greetMethod = Person.class.getMethod("greet");
String result = (String) greetMethod.invoke(person);
System.out.println(result);

// private メソッドの呼び出し
Method secretMethod = Person.class.getDeclaredMethod("getSecret");
secretMethod.setAccessible(true);
System.out.println(secretMethod.invoke(person));
\`\`\`

### アノテーションの取得

\`\`\`java
for (Method m : MyTests.class.getDeclaredMethods()) {
    Test annotation = m.getAnnotation(Test.class);
    if (annotation != null) {
        System.out.println(m.getName() + ": " + annotation.value());
        m.invoke(new MyTests());
    }
}
\`\`\`

> **注意**: リフレクションはカプセル化を破るため、必要な場合のみ使用しましょう。パフォーマンスのオーバーヘッドもあります。`
    }
  ]
};
