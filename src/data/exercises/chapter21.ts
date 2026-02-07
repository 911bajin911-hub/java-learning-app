import { Exercise } from "@/types/exercise";

export const chapter21Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "21-mc-1",
    question:
      "NIO.2 の Path に関する説明として正しいものはどれですか？（すべて選択）",
    options: [
      "Path はインターフェースである",
      "Path.of() または Paths.get() でインスタンスを生成できる",
      "Path はファイルが実際に存在することを保証する",
      "resolve() メソッドでパスを結合できる",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "Path はjava.nio.fileパッケージのインターフェースです。Path.of()（Java 11以降）またはPaths.get() でインスタンスを生成できます。Path オブジェクトはファイルシステム上のパスを表す抽象概念であり、実際にファイルが存在するかどうかは保証しません。resolve() は相対パスを現在のパスに結合します。",
  },
  {
    type: "multiple_choice",
    id: "21-mc-2",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nPath path = Path.of(\"/home/user/docs/report.txt\");\nSystem.out.println(path.getNameCount());\nSystem.out.println(path.getName(1));\nSystem.out.println(path.getParent());\n```",
    options: [
      "4\\nuser\\n/home/user/docs",
      "5\\ndocs\\n/home/user/docs",
      "4\\nuser\\n/home/user/docs/",
      "3\\ndocs\\n/home/user",
    ],
    correctIndexes: [0],
    explanation:
      "getNameCount() はルート要素を除いたパス要素の数を返します。/home/user/docs/report.txt の場合、home(0), user(1), docs(2), report.txt(3) の4つです。getName(1) はインデックス1の要素 \"user\" を返します。getParent() は親パス \"/home/user/docs\" を返します。",
  },
  {
    type: "multiple_choice",
    id: "21-mc-3",
    question:
      "Files クラスのメソッドに関する説明として正しいものはどれですか？（すべて選択）",
    options: [
      "Files.readAllLines() はファイルの全行をList<String>で返す",
      "Files.copy() はデフォルトで既存ファイルを上書きする",
      "Files.walk() はディレクトリツリーを再帰的に走査するStreamを返す",
      "Files.lines() は遅延評価のStream<String>を返す",
    ],
    correctIndexes: [0, 2, 3],
    explanation:
      "Files.readAllLines() は全行をListで返します（メモリに全行読み込み）。Files.copy() はデフォルトでは既存ファイルがあると FileAlreadyExistsException をスローします。上書きするには StandardCopyOption.REPLACE_EXISTING を指定する必要があります。Files.walk() は再帰的走査のStreamを返し、Files.lines() は遅延評価のStreamを返します。",
  },
  {
    type: "multiple_choice",
    id: "21-mc-4",
    question:
      "Javaのシリアライズに関する説明として正しいものはどれですか？（すべて選択）",
    options: [
      "Serializable インターフェースを実装する必要がある",
      "transient 修飾子を付けたフィールドはシリアライズされない",
      "serialVersionUID はデシリアライズ時のバージョン互換性チェックに使われる",
      "static フィールドもシリアライズの対象である",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "シリアライズにはSerializableインターフェースの実装が必要です。transient修飾子を付けたフィールドはシリアライズから除外されます。serialVersionUIDはクラスのバージョン管理に使用され、不一致の場合はInvalidClassExceptionが発生します。staticフィールドはインスタンスではなくクラスに属するため、シリアライズの対象外です。",
  },
  {
    type: "multiple_choice",
    id: "21-mc-5",
    question:
      "try-with-resources文に関する説明として正しいものはどれですか？（すべて選択）",
    options: [
      "AutoCloseable インターフェースを実装したリソースを自動的にクローズする",
      "複数のリソースをセミコロンで区切って宣言できる",
      "catch節やfinally節は省略できる",
      "リソースは宣言した順にクローズされる",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "try-with-resourcesはAutoCloseableを実装したリソースを自動クローズします。複数リソースはセミコロンで区切り、catch/finallyは省略可能です。リソースのクローズ順序は宣言の逆順（最後に宣言されたものが最初にクローズ）です。これはスタック的なLIFO（Last In, First Out）の順序です。",
  },
  {
    type: "fill_in_blank",
    id: "21-fb-1",
    description:
      "NIO.2を使ってファイルの内容を読み込み、行数を表示するコードを完成させてください。",
    code: `Path path = Path.of("data.txt");
try (Stream<String> lines = Files.____(path)) {
    long count = lines.____();
    System.out.println("行数: " + count);
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["lines"] },
      { id: "b2", acceptedAnswers: ["count", "count()"] },
    ],
    explanation:
      "Files.lines() はファイルの各行を遅延評価のStream<String>として返します。大きなファイルでもメモリ効率が良いです。Stream は AutoCloseable を実装しているため、try-with-resources で使用すべきです。count() はストリームの要素数を返す終端操作です。",
  },
  {
    type: "fill_in_blank",
    id: "21-fb-2",
    description:
      "パスの正規化と相対パスの解決を行うコードを完成させてください。",
    code: `Path base = Path.of("/home/user/docs");
Path relative = Path.of("../images/photo.jpg");
Path resolved = base.____(relative).____();
System.out.println(resolved);
// 出力: /home/user/images/photo.jpg`,
    blanks: [
      { id: "b1", acceptedAnswers: ["resolve"] },
      { id: "b2", acceptedAnswers: ["normalize"] },
    ],
    explanation:
      "resolve() は基本パスに相対パスを結合します。結果は \"/home/user/docs/../images/photo.jpg\" となります。normalize() は \"..\" や \".\" を解決してパスを正規化し、\"/home/user/images/photo.jpg\" となります。toRealPath() は正規化に加えてシンボリックリンクの解決やファイル存在確認も行います。",
  },
  {
    type: "fill_in_blank",
    id: "21-fb-3",
    description:
      "ObjectOutputStream を使ってオブジェクトをシリアライズするコードを完成させてください。",
    code: `class User implements ____ {
    private String name;
    private transient String password;
    // コンストラクタ、getter省略
}

User user = new User("Taro", "secret");
try (ObjectOutputStream oos = new ____(
        new FileOutputStream("user.dat"))) {
    oos.____(user);
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["Serializable", "java.io.Serializable"] },
      { id: "b2", acceptedAnswers: ["ObjectOutputStream"] },
      { id: "b3", acceptedAnswers: ["writeObject"] },
    ],
    explanation:
      "シリアライズにはSerializableインターフェースの実装が必要です。ObjectOutputStreamのwriteObject()メソッドでオブジェクトをバイトストリームに変換して書き出します。transient修飾子が付いたpasswordフィールドはシリアライズされず、デシリアライズ時にnullになります。",
  },
  {
    type: "code_writing",
    id: "21-cw-1",
    description:
      "NIO.2のFiles.walk()を使用して、指定ディレクトリ以下の全ての.javaファイルを検索し、ファイルパスとサイズ（バイト数）を表示するプログラムを書いてください。ディレクトリは\"/project/src\"とします。",
    starterCode: `import java.io.IOException;
import java.nio.file.*;
import java.util.stream.Stream;

public class JavaFileFinder {
    public static void main(String[] args) {
        Path dir = Path.of("/project/src");
        // ここにコードを書いてください

    }
}`,
    keywords: ["Files.walk", "filter", "endsWith", "Files.size"],
    sampleAnswer: `import java.io.IOException;
import java.nio.file.*;
import java.util.stream.Stream;

public class JavaFileFinder {
    public static void main(String[] args) {
        Path dir = Path.of("/project/src");
        try (Stream<Path> stream = Files.walk(dir)) {
            stream.filter(Files::isRegularFile)
                  .filter(p -> p.toString().endsWith(".java"))
                  .forEach(p -> {
                      try {
                          long size = Files.size(p);
                          System.out.println(p + " (" + size + " bytes)");
                      } catch (IOException e) {
                          System.err.println("サイズ取得エラー: " + p);
                      }
                  });
        } catch (IOException e) {
            System.err.println("ディレクトリの走査に失敗しました: " + e.getMessage());
        }
    }
}`,
    explanation:
      "Files.walk() はディレクトリツリーを再帰的に深さ優先で走査し、Stream<Path>を返します。Streamは必ずクローズする必要があるため、try-with-resourcesを使用します。Files::isRegularFileで通常ファイルのみをフィルタし、endsWith(\".java\")でJavaファイルを選択します。Files.size()はIOExceptionをスローする可能性があるため、forEach内でtry-catchが必要です。",
  },
  {
    type: "code_writing",
    id: "21-cw-2",
    description:
      "BufferedReaderとBufferedWriterを使用して、テキストファイルを読み込み、各行に行番号を付けて別のファイルに書き出すプログラムを書いてください。入力ファイルは\"input.txt\"、出力ファイルは\"output.txt\"とします。try-with-resources文を使用してください。",
    starterCode: `import java.io.*;
import java.nio.file.*;

public class LineNumberWriter {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "1: (1行目の内容)\n2: (2行目の内容)\n...",
    keywords: ["BufferedReader", "BufferedWriter", "try", "readLine", "write", "newLine"],
    sampleAnswer: `import java.io.*;
import java.nio.file.*;

public class LineNumberWriter {
    public static void main(String[] args) {
        try (BufferedReader reader = Files.newBufferedReader(Path.of("input.txt"));
             BufferedWriter writer = Files.newBufferedWriter(Path.of("output.txt"))) {
            String line;
            int lineNum = 1;
            while ((line = reader.readLine()) != null) {
                writer.write(lineNum + ": " + line);
                writer.newLine();
                lineNum++;
            }
            System.out.println("書き込み完了: " + (lineNum - 1) + "行");
        } catch (IOException e) {
            System.err.println("エラー: " + e.getMessage());
        }
    }
}`,
    explanation:
      "Files.newBufferedReader()とFiles.newBufferedWriter()はNIO.2でバッファ付きリーダー/ライターを生成する便利なメソッドです。try-with-resourcesで複数リソースをセミコロンで区切って宣言できます。readLine()はnullを返すまでループし、write()で書き込み、newLine()でプラットフォーム依存の改行を挿入します。リソースはclose時に自動的にフラッシュされます。",
  },
  // ---- 以下、追加問題 ----
  {
    type: "multiple_choice",
    id: "21-mc-6",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nPath p1 = Path.of(\"/home/user\");\nPath p2 = Path.of(\"/home/admin/docs\");\nPath relative = p1.relativize(p2);\nSystem.out.println(relative);\n```",
    options: [
      "../admin/docs",
      "/home/admin/docs",
      "admin/docs",
      "IllegalArgumentException が発生する",
    ],
    correctIndexes: [0],
    explanation:
      "relativize()は、あるパスから別のパスへの相対パスを計算します。/home/userから/home/admin/docsに到達するには、まず1つ上（..）に行き、そこからadmin/docsに進む必要があるため、../admin/docsになります。両方のパスが絶対パスまたは相対パスである必要があり、混在するとIllegalArgumentExceptionがスローされます。",
  },
  {
    type: "multiple_choice",
    id: "21-mc-7",
    question:
      "Files.find()とFiles.walk()の違いについて正しいものをすべて選びなさい。",
    options: [
      "Files.find()はBiPredicate<Path, BasicFileAttributes>でフィルタできる",
      "Files.walk()はフィルタ条件を引数に取れない",
      "Files.find()はFiles.walk()より常に高速である",
      "どちらもStream<Path>を返す",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "Files.find()はBiPredicateを引数に取り、PathとBasicFileAttributesの両方を使ってフィルタリングできます。Files.walk()はフィルタを引数に取れず、返されたStreamにfilter()を適用する必要があります。Files.find()はファイル属性をフィルタ内で直接参照できるため、別途Files.readAttributes()を呼ぶ必要がなく効率的ですが、「常に高速」とは限りません。",
  },
  {
    type: "multiple_choice",
    id: "21-mc-8",
    question:
      "次のコードの出力結果として正しいものはどれですか？\n```java\nPath path = Path.of(\"home/user/./docs/../images/photo.jpg\");\nSystem.out.println(path.normalize());\nSystem.out.println(path.getNameCount());\n```",
    options: [
      "home/user/images/photo.jpg\\n7",
      "home/user/images/photo.jpg\\n4",
      "home/user/./docs/../images/photo.jpg\\n7",
      "/home/user/images/photo.jpg\\n7",
    ],
    correctIndexes: [0],
    explanation:
      "normalize()は . と .. を解決してパスを正規化します。./は無視され、docs/..は互いに打ち消されます。ただし、getNameCount()は元のパスに対して呼ばれているため、正規化前の要素数7（home, user, ., docs, .., images, photo.jpg）を返します。normalize()は新しいPathオブジェクトを返し、元のパスは変更しません。",
  },
  {
    type: "multiple_choice",
    id: "21-mc-9",
    question:
      "次のうち、InputStream と Reader の違いについて正しいものをすべて選びなさい。",
    options: [
      "InputStreamはバイトストリーム、Readerは文字ストリームである",
      "Readerは文字エンコーディングを扱う",
      "InputStreamのread()はintを返し、-1でストリーム終了を表す",
      "InputStreamReaderはInputStreamをReaderに変換するブリッジクラスである",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "InputStreamはバイト単位（byte）でデータを読み込み、Readerは文字単位（char）で読み込みます。Readerは内部で文字エンコーディング（UTF-8等）の変換を行います。InputStreamのread()は0〜255のintまたは-1を返します。InputStreamReaderはバイトストリームと文字ストリームのブリッジであり、エンコーディングを指定してバイトを文字に変換します。",
  },
  {
    type: "multiple_choice",
    id: "21-mc-10",
    question:
      "Files.writeString()とFiles.readString()に関する説明として正しいものをすべて選びなさい。",
    options: [
      "Java 11で追加されたメソッドである",
      "デフォルトのCharsetはUTF-8である",
      "Files.writeString()は既存ファイルを上書きする",
      "Files.readString()はファイル全体を1つのStringとして返す",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "Files.writeString()とFiles.readString()はJava 11で追加された便利なメソッドです。デフォルトでUTF-8エンコーディングを使用します。writeString()はデフォルトでCREATEとTRUNCATE_EXISTINGオプションが適用されるため、ファイルが存在すれば上書き、なければ新規作成されます。readString()はファイル内容を1つの文字列として返します。",
  },
  {
    type: "multiple_choice",
    id: "21-mc-11",
    question:
      "次のコードで、try-with-resources のリソースのクローズ順序とcatch/finally の実行順序はどうなりますか？\n```java\ntry (Resource r1 = new Resource(\"A\");\n     Resource r2 = new Resource(\"B\")) {\n    System.out.println(\"try\");\n} catch (Exception e) {\n    System.out.println(\"catch\");\n} finally {\n    System.out.println(\"finally\");\n}\n```\nResourceのclose()は名前を出力するものとします。",
    options: [
      "try → B → A → finally",
      "try → A → B → finally",
      "try → B → A → catch → finally",
      "try → finally → B → A",
    ],
    correctIndexes: [0],
    explanation:
      "リソースは宣言の逆順でクローズされるため、B（後に宣言）が先にクローズされ、次にA（先に宣言）がクローズされます。その後finally節が実行されます。例外が発生しない場合、catch節は実行されません。この順序はLIFO（Last In, First Out）です。",
  },
  {
    type: "multiple_choice",
    id: "21-mc-12",
    question:
      "次のコードで、suppressed exception（抑制された例外）が発生するのはどのような場合ですか？\n```java\ntry (AutoCloseable resource = getResource()) {\n    throw new Exception(\"try例外\");\n}\n```",
    options: [
      "resource.close()も例外をスローした場合、close()の例外がsuppressedになる",
      "tryブロックの例外がsuppressedになる",
      "suppressed exceptionは発生しない",
      "コンパイルエラー",
    ],
    correctIndexes: [0],
    explanation:
      "tryブロックとclose()の両方で例外が発生した場合、tryブロックの例外が主例外となり、close()の例外はsuppressed exception（抑制された例外）として主例外に追加されます。getSuppressed()メソッドで取得できます。これにより、tryブロックの元の例外情報を失わずに、close()の例外も記録できます。",
  },
  {
    type: "multiple_choice",
    id: "21-mc-13",
    question:
      "WatchServiceに関する説明として正しいものをすべて選びなさい。",
    options: [
      "ファイルシステムの変更をモニタリングできる",
      "ENTRY_CREATE、ENTRY_MODIFY、ENTRY_DELETEのイベントを監視できる",
      "ディレクトリのみ登録可能で、個別ファイルは登録できない",
      "WatchServiceはAutoCloseableを実装している",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "WatchServiceはNIO.2のファイル変更監視機能です。ディレクトリにWatchKeyを登録し、ファイルの作成・変更・削除イベントを検知できます。個別ファイルではなくディレクトリ単位で登録します。WatchServiceはAutoCloseableを実装しているため、try-with-resourcesで使用できます。",
  },
  {
    type: "fill_in_blank",
    id: "21-fb-4",
    description:
      "Files.copy()でファイルをコピーし、既存ファイルがあれば上書きするコードを完成させてください。",
    code: `Path source = Path.of("original.txt");
Path target = Path.of("backup.txt");
Files.____(source, target, StandardCopyOption.____);`,
    blanks: [
      { id: "b1", acceptedAnswers: ["copy"] },
      { id: "b2", acceptedAnswers: ["REPLACE_EXISTING"] },
    ],
    explanation:
      "Files.copy()のデフォルトでは、ターゲットファイルが既に存在するとFileAlreadyExistsExceptionがスローされます。StandardCopyOption.REPLACE_EXISTINGを指定することで上書きが可能になります。他にもCOPY_ATTRIBUTES（属性もコピー）やATOMIC_MOVE（Files.move()で使用）などのオプションがあります。",
  },
  {
    type: "fill_in_blank",
    id: "21-fb-5",
    description:
      "Files.list()を使ってディレクトリの内容を一覧表示するコードを完成させてください。",
    code: `Path dir = Path.of("/home/user");
try (Stream<Path> stream = Files.____(dir)) {
    stream.filter(Files::____)
          .forEach(System.out::println);
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["list"] },
      { id: "b2", acceptedAnswers: ["isDirectory", "isRegularFile"] },
    ],
    explanation:
      "Files.list()は指定されたディレクトリの直接の子要素をStream<Path>として返します（再帰的には探索しない）。Files.walk()と異なり1階層のみです。Streamを返すためtry-with-resourcesでクローズする必要があります。Files::isDirectoryやFiles::isRegularFileで種類をフィルタリングできます。",
  },
  {
    type: "fill_in_blank",
    id: "21-fb-6",
    description:
      "Files.readAttributes()でファイルの属性情報を取得するコードを完成させてください。",
    code: `Path path = Path.of("data.txt");
BasicFileAttributes attrs = Files.____(path, ____.class);
System.out.println("サイズ: " + attrs.____());
System.out.println("作成日時: " + attrs.creationTime());
System.out.println("ディレクトリ: " + attrs.____());`,
    blanks: [
      { id: "b1", acceptedAnswers: ["readAttributes"] },
      { id: "b2", acceptedAnswers: ["BasicFileAttributes"] },
      { id: "b3", acceptedAnswers: ["size"] },
      { id: "b4", acceptedAnswers: ["isDirectory"] },
    ],
    explanation:
      "Files.readAttributes()はファイルの属性を一括で読み取ります。BasicFileAttributesはsize()、creationTime()、lastModifiedTime()、isDirectory()、isRegularFile()などの基本属性を提供します。個別にFiles.size()やFiles.isDirectory()を呼ぶよりも効率的です（1回のシステムコールで複数属性を取得）。",
  },
  {
    type: "fill_in_blank",
    id: "21-fb-7",
    description:
      "デシリアライズでオブジェクトを復元するコードを完成させてください。",
    code: `try (ObjectInputStream ois = new ObjectInputStream(
        new ____(____("user.dat")))) {
    User user = (User) ois.____();
    System.out.println(user.getName());
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["FileInputStream"] },
      { id: "b2", acceptedAnswers: ["new FileInputStream", ""] },
      { id: "b3", acceptedAnswers: ["readObject"] },
    ],
    explanation:
      "ObjectInputStreamのreadObject()メソッドでデシリアライズ（バイトストリームからオブジェクトの復元）を行います。戻り値はObject型なので、適切な型へのキャストが必要です。クラスのserialVersionUIDが一致しない場合はInvalidClassExceptionがスローされます。transientフィールドはデフォルト値（参照型はnull、intは0等）で復元されます。",
  },
  {
    type: "code_writing",
    id: "21-cw-3",
    description:
      "Files.walkFileTree()とSimpleFileVisitorを使用して、指定ディレクトリ以下のすべてのファイルとディレクトリを削除する（ディレクトリごと削除する）プログラムを書いてください。削除するディレクトリは\"/tmp/test\"とします。",
    starterCode: `import java.io.*;
import java.nio.file.*;
import java.nio.file.attribute.BasicFileAttributes;

public class DirectoryDeleter {
    public static void main(String[] args) throws IOException {
        Path dir = Path.of("/tmp/test");
        // ここにコードを書いてください

    }
}`,
    keywords: ["walkFileTree", "SimpleFileVisitor", "visitFile", "postVisitDirectory", "Files.delete"],
    sampleAnswer: `import java.io.*;
import java.nio.file.*;
import java.nio.file.attribute.BasicFileAttributes;

public class DirectoryDeleter {
    public static void main(String[] args) throws IOException {
        Path dir = Path.of("/tmp/test");
        Files.walkFileTree(dir, new SimpleFileVisitor<Path>() {
            @Override
            public FileVisitResult visitFile(Path file, BasicFileAttributes attrs)
                    throws IOException {
                Files.delete(file);
                System.out.println("ファイル削除: " + file);
                return FileVisitResult.CONTINUE;
            }

            @Override
            public FileVisitResult postVisitDirectory(Path dir, IOException exc)
                    throws IOException {
                Files.delete(dir);
                System.out.println("ディレクトリ削除: " + dir);
                return FileVisitResult.CONTINUE;
            }
        });
        System.out.println("削除完了");
    }
}`,
    explanation:
      "Files.walkFileTree()はディレクトリツリーを走査し、FileVisitorの各メソッドを呼び出します。SimpleFileVisitorはFileVisitorの空実装を提供するクラスです。ディレクトリを削除するには中身を先に削除する必要があるため、visitFile()でファイルを削除し、postVisitDirectory()（ディレクトリの内容をすべて処理した後に呼ばれる）でディレクトリを削除します。FileVisitResult.CONTINUEで走査を続行します。",
  },
  {
    type: "code_writing",
    id: "21-cw-4",
    description:
      "PrintWriterとScanner を使って、CSVファイルを読み込み、特定の列でフィルタリングした結果を新しいCSVファイルに書き出すプログラムを書いてください。入力CSV（employees.csv）は「名前,部署,給与」形式で、「開発」部署のデータだけをoutput.csvに書き出してください。ヘッダー行も含めてください。",
    starterCode: `import java.io.*;
import java.nio.file.*;
import java.util.*;

public class CsvFilter {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    keywords: ["BufferedReader", "PrintWriter", "split", "readLine", "println"],
    sampleAnswer: `import java.io.*;
import java.nio.file.*;
import java.util.*;

public class CsvFilter {
    public static void main(String[] args) {
        try (BufferedReader reader = Files.newBufferedReader(Path.of("employees.csv"));
             PrintWriter writer = new PrintWriter(Files.newBufferedWriter(Path.of("output.csv")))) {

            String header = reader.readLine();
            if (header != null) {
                writer.println(header);
            }

            String line;
            int count = 0;
            while ((line = reader.readLine()) != null) {
                String[] fields = line.split(",");
                if (fields.length >= 2 && fields[1].trim().equals("開発")) {
                    writer.println(line);
                    count++;
                }
            }
            System.out.println("開発部門: " + count + "件を書き出しました");
        } catch (IOException e) {
            System.err.println("エラー: " + e.getMessage());
        }
    }
}`,
    explanation:
      "BufferedReaderでCSVを1行ずつ読み、split(\",\")でカンマ区切りのフィールドに分割します。PrintWriterはprintln()で改行付き出力ができる便利なクラスです。最初の行はヘッダーとして無条件に書き出し、残りの行は部署列（インデックス1）でフィルタリングします。PrintWriterはBufferedWriterをラップしてフォーマット出力機能を追加します。",
  },
  {
    type: "code_writing",
    id: "21-cw-5",
    description:
      "Files.createTempFile()を使用して一時ファイルを作成し、データを書き込んでから読み込むプログラムを書いてください。また、ShutdownHookを登録して、JVM終了時に一時ファイルを自動削除するようにしてください。ファイルにはFiles.writeString()とFiles.readString()を使用してください。",
    starterCode: `import java.io.*;
import java.nio.file.*;

public class TempFileDemo {
    public static void main(String[] args) throws IOException {
        // ここにコードを書いてください

    }
}`,
    keywords: ["createTempFile", "writeString", "readString", "deleteIfExists", "addShutdownHook"],
    sampleAnswer: `import java.io.*;
import java.nio.file.*;

public class TempFileDemo {
    public static void main(String[] args) throws IOException {
        Path tempFile = Files.createTempFile("myapp_", ".tmp");
        System.out.println("一時ファイル: " + tempFile);

        // シャットダウンフック: JVM終了時に一時ファイルを削除
        Runtime.getRuntime().addShutdownHook(new Thread(() -> {
            try {
                Files.deleteIfExists(tempFile);
                System.out.println("一時ファイルを削除しました");
            } catch (IOException e) {
                System.err.println("削除失敗: " + e.getMessage());
            }
        }));

        // データ書き込み
        Files.writeString(tempFile, "一時的なデータです。\\n処理中...");
        System.out.println("書き込み完了");

        // データ読み込み
        String content = Files.readString(tempFile);
        System.out.println("読み込み内容:\\n" + content);
    }
}`,
    explanation:
      "Files.createTempFile(prefix, suffix)はシステムの一時ディレクトリに一時ファイルを作成します。プレフィックスとサフィックスでファイル名をカスタマイズできます。Runtime.addShutdownHook()はJVM正常終了時に実行されるスレッドを登録します。Files.deleteIfExists()はファイルが存在する場合のみ削除し、存在しなくてもNoSuchFileExceptionをスローしません。Files.writeString()とreadString()はJava 11の便利なユーティリティです。",
  },
];
