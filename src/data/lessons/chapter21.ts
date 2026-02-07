import { Chapter } from "@/types/lesson";

export const chapter21: Chapter = {
  id: 21,
  title: "ファイルI/O と NIO.2",
  phase: 3,
  description: "ファイル操作の基本と応用",
  sections: [
    {
      id: "21-1",
      title: "PathとFilesクラス",
      content: `## Path と Files クラス

NIO.2（Java 7+）のファイル操作の中核です。

\`\`\`java
import java.nio.file.*;

// Path の作成
Path path1 = Path.of("src", "main", "java");
Path path2 = Paths.get("/home/user/file.txt");

// Path の情報取得
System.out.println(path2.getFileName());   // file.txt
System.out.println(path2.getParent());     // /home/user
System.out.println(path2.getRoot());       // /
System.out.println(path2.getNameCount());  // 3

// Path の結合
Path base = Path.of("/home/user");
Path resolved = base.resolve("documents/file.txt");
// /home/user/documents/file.txt

// Path の正規化
Path messy = Path.of("/home/./user/../user/file.txt");
System.out.println(messy.normalize());
// /home/user/file.txt
\`\`\`

### Files クラスの基本操作

\`\`\`java
Path file = Path.of("test.txt");

// 存在確認
boolean exists = Files.exists(file);

// ファイル作成・削除
Files.createFile(Path.of("new.txt"));
Files.delete(Path.of("new.txt"));

// ディレクトリ作成
Files.createDirectories(Path.of("a/b/c"));

// コピー・移動
Files.copy(Path.of("src.txt"), Path.of("dest.txt"));
Files.move(Path.of("old.txt"), Path.of("new.txt"));
\`\`\``
    },
    {
      id: "21-2",
      title: "ファイルの読み書き（NIO.2）",
      content: `## ファイルの読み書き（NIO.2）

\`\`\`java
import java.nio.file.*;
import java.util.List;

// 全行を読み込み
List<String> lines = Files.readAllLines(Path.of("data.txt"));

// 全内容を文字列で読み込み
String content = Files.readString(Path.of("data.txt"));

// 書き込み
Files.writeString(Path.of("output.txt"), "Hello World");

// 行のリストを書き込み
Files.write(Path.of("output.txt"),
    List.of("line1", "line2", "line3"));

// 追記
Files.writeString(Path.of("log.txt"), "追加行\\n",
    StandardOpenOption.APPEND);
\`\`\`

### Stream を使ったファイル操作

\`\`\`java
// 行ごとのストリーム（大きなファイルに最適）
try (var stream = Files.lines(Path.of("data.txt"))) {
    stream.filter(line -> line.contains("Java"))
          .forEach(System.out::println);
}

// ディレクトリ内のファイル一覧
try (var stream = Files.list(Path.of("."))) {
    stream.forEach(System.out::println);
}

// 再帰的ファイル探索
try (var stream = Files.walk(Path.of("src"))) {
    stream.filter(p -> p.toString().endsWith(".java"))
          .forEach(System.out::println);
}
\`\`\``
    },
    {
      id: "21-3",
      title: "InputStream/OutputStream",
      content: `## InputStream / OutputStream

バイトストリームによるファイル操作（レガシーI/O）です。

\`\`\`java
import java.io.*;

// ファイルの読み込み（バイト単位）
try (FileInputStream fis = new FileInputStream("image.png")) {
    int data;
    while ((data = fis.read()) != -1) {
        // dataは0-255のバイト値
    }
}

// バッファ付き読み込み（高速）
try (BufferedInputStream bis =
     new BufferedInputStream(new FileInputStream("large.dat"))) {
    byte[] buffer = new byte[1024];
    int bytesRead;
    while ((bytesRead = bis.read(buffer)) != -1) {
        // buffer[0..bytesRead-1] にデータ
    }
}

// ファイルの書き込み
try (FileOutputStream fos = new FileOutputStream("output.dat")) {
    fos.write(65);  // 'A' を書き込み
    fos.write(new byte[]{66, 67, 68});  // BCD を書き込み
}
\`\`\``
    },
    {
      id: "21-4",
      title: "Reader/Writer",
      content: `## Reader / Writer

文字ストリームによるテキストファイル操作です。

\`\`\`java
// BufferedReader でテキスト読み込み
try (BufferedReader br = new BufferedReader(new FileReader("data.txt"))) {
    String line;
    while ((line = br.readLine()) != null) {
        System.out.println(line);
    }
}

// BufferedWriter でテキスト書き込み
try (BufferedWriter bw = new BufferedWriter(new FileWriter("output.txt"))) {
    bw.write("1行目");
    bw.newLine();
    bw.write("2行目");
}

// PrintWriter（便利なメソッド付き）
try (PrintWriter pw = new PrintWriter(new FileWriter("log.txt", true))) {
    pw.println("ログメッセージ");
    pw.printf("値: %d%n", 42);
}
\`\`\`

### 文字エンコーディング

\`\`\`java
// エンコーディングを指定
try (BufferedReader br = new BufferedReader(
     new InputStreamReader(
         new FileInputStream("data.txt"), "UTF-8"))) {
    // ...
}

// NIO.2 なら簡潔
List<String> lines = Files.readAllLines(
    Path.of("data.txt"), java.nio.charset.StandardCharsets.UTF_8);
\`\`\``
    },
    {
      id: "21-5",
      title: "シリアライズとデシリアライズ",
      content: `## シリアライズとデシリアライズ

オブジェクトをバイトストリームに変換（シリアライズ）し、復元（デシリアライズ）します。

\`\`\`java
import java.io.*;

public class User implements Serializable {
    private static final long serialVersionUID = 1L;

    private String name;
    private int age;
    private transient String password; // シリアライズ対象外

    public User(String name, int age, String password) {
        this.name = name;
        this.age = age;
        this.password = password;
    }

    @Override
    public String toString() {
        return "User{name=" + name + ", age=" + age +
               ", password=" + password + "}";
    }
}
\`\`\`

\`\`\`java
// シリアライズ（書き出し）
User user = new User("太郎", 25, "secret123");
try (ObjectOutputStream oos =
     new ObjectOutputStream(new FileOutputStream("user.dat"))) {
    oos.writeObject(user);
}

// デシリアライズ（読み込み）
try (ObjectInputStream ois =
     new ObjectInputStream(new FileInputStream("user.dat"))) {
    User loaded = (User) ois.readObject();
    System.out.println(loaded);
    // User{name=太郎, age=25, password=null}
    // transient フィールドは復元されない
}
\`\`\`

> **serialVersionUID**: クラスのバージョン管理に使用。省略すると自動生成されますが、明示的に定義することが推奨されます。`
    }
  ]
};
