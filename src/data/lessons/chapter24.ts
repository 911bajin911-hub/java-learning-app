import { Chapter } from "@/types/lesson";

export const chapter24: Chapter = {
  id: 24,
  title: "JDBC",
  phase: 3,
  description: "DriverManager、Connection、PreparedStatement、ResultSet、トランザクションによるデータベース操作",
  sections: [
    {
      id: "24-1",
      title: "JDBCの概要とアーキテクチャ",
      content: `## JDBCの概要とアーキテクチャ

JDBC（Java Database Connectivity）は、Javaアプリケーションからリレーショナルデータベースにアクセスするための標準APIです。
JDBCを使うことで、データベースの種類に依存しない統一的なインターフェースでSQL操作が可能になります。

### JDBCの構成要素

JDBCは以下の主要コンポーネントで構成されます。

\`\`\`
┌─────────────────────────┐
│   Javaアプリケーション     │
│  ┌────────────────────┐  │
│  │   JDBC API         │  │
│  │  (java.sql パッケージ) │
│  └────────┬───────────┘  │
│           │              │
│  ┌────────▼───────────┐  │
│  │  JDBCドライバ       │  │
│  │  (各DB固有の実装)    │  │
│  └────────┬───────────┘  │
└───────────┼──────────────┘
            │
   ┌────────▼───────────┐
   │  データベース        │
   │  (MySQL, PostgreSQL │
   │   Oracle, etc.)     │
   └────────────────────┘
\`\`\`

### JDBC APIの主要インターフェース

\`\`\`java
import java.sql.*;

// 主要なインターフェースの関係
// DriverManager → Connection → Statement/PreparedStatement → ResultSet

// 1. DriverManager: データベース接続を管理する
// 2. Connection: データベースとの接続を表す
// 3. Statement / PreparedStatement: SQL文を実行する
// 4. ResultSet: クエリ結果を保持する
// 5. SQLException: JDBC操作で発生する例外
\`\`\`

### JDBCドライバの種類

JDBCドライバには歴史的に4つのタイプがありますが、現在使われるのは主にType 4です。

| タイプ | 名称 | 説明 |
|:---|:---|:---|
| Type 1 | JDBC-ODBC ブリッジ | ODBCドライバを経由（Java 8で廃止） |
| Type 2 | ネイティブAPI | DB固有のネイティブライブラリを使用 |
| Type 3 | ネットプロトコル | ミドルウェア経由 |
| Type 4 | シンドライバ（Thin） | 純粋Java実装、最も一般的 |

### JDBC URLの形式

データベースへの接続にはJDBC URLを使用します。形式はデータベースごとに異なります。

\`\`\`java
// JDBC URLの一般的な形式
// jdbc:<サブプロトコル>:<サブネーム>

// MySQL
String mysqlUrl = "jdbc:mysql://localhost:3306/mydb";

// PostgreSQL
String postgresUrl = "jdbc:postgresql://localhost:5432/mydb";

// Oracle
String oracleUrl = "jdbc:oracle:thin:@localhost:1521:mydb";

// H2 (インメモリ)
String h2Url = "jdbc:h2:mem:testdb";

// SQLite
String sqliteUrl = "jdbc:sqlite:path/to/database.db";
\`\`\`

### JDBCプログラムの基本フロー

\`\`\`java
import java.sql.*;

public class JdbcBasicFlow {
    public static void main(String[] args) {
        // JDBC URLとログイン情報
        String url = "jdbc:mysql://localhost:3306/sampledb";
        String user = "root";
        String password = "password";

        // 1. 接続の確立
        // 2. ステートメントの作成
        // 3. SQLの実行
        // 4. 結果の処理
        // 5. リソースの解放

        // try-with-resources でリソースを自動解放
        try (Connection conn = DriverManager.getConnection(url, user, password);
             Statement stmt = conn.createStatement();
             ResultSet rs = stmt.executeQuery("SELECT id, name FROM users")) {

            while (rs.next()) {
                int id = rs.getInt("id");
                String name = rs.getString("name");
                System.out.println("ID: " + id + ", Name: " + name);
            }

        } catch (SQLException e) {
            System.out.println("SQLState: " + e.getSQLState());
            System.out.println("ErrorCode: " + e.getErrorCode());
            System.out.println("Message: " + e.getMessage());
        }
    }
}
\`\`\`

### 試験のポイント

- JDBC APIは \`java.sql\` パッケージに含まれる
- \`DriverManager\`、\`Connection\`、\`Statement\`、\`ResultSet\` の役割と関係を把握すること
- JDBC URLの基本形式 \`jdbc:<サブプロトコル>:<サブネーム>\` を覚えること
- \`Connection\`、\`Statement\`、\`ResultSet\` は \`AutoCloseable\` を実装しているため、try-with-resources が使える
- \`SQLException\` はチェック例外である`,
    },
    {
      id: "24-2",
      title: "データベース接続",
      content: `## データベース接続

JDBCでのデータベース接続は \`DriverManager.getConnection()\` メソッドを使用します。
接続の確立方法、ドライバの登録、接続プロパティの指定方法について学びます。

### DriverManagerによる接続

\`\`\`java
import java.sql.*;

public class ConnectionDemo {
    public static void main(String[] args) {
        // 方法1: URL、ユーザー名、パスワードを個別に指定
        try (Connection conn = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/sampledb",
                "root",
                "password")) {
            System.out.println("接続成功: " + conn.getCatalog());
        } catch (SQLException e) {
            e.printStackTrace();
        }

        // 方法2: URLにユーザー名とパスワードを含める
        try (Connection conn = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/sampledb?user=root&password=password")) {
            System.out.println("接続成功");
        } catch (SQLException e) {
            e.printStackTrace();
        }

        // 方法3: Propertiesオブジェクトを使用
        java.util.Properties props = new java.util.Properties();
        props.setProperty("user", "root");
        props.setProperty("password", "password");
        props.setProperty("useSSL", "true");
        props.setProperty("serverTimezone", "Asia/Tokyo");

        try (Connection conn = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/sampledb", props)) {
            System.out.println("接続成功");
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}
\`\`\`

### JDBCドライバの登録

JDBC 4.0（Java 6）以降、ドライバはServiceProviderメカニズムにより自動的にロードされます。

\`\`\`java
import java.sql.*;

public class DriverRegistration {
    public static void main(String[] args) throws Exception {
        // JDBC 4.0以降（自動ロード）
        // JDBCドライバのJARファイルがクラスパスにあれば、
        // META-INF/services/java.sql.Driver ファイルにより自動登録される
        Connection conn = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/sampledb", "root", "password");

        // JDBC 4.0より前（手動ロード）- 参考情報
        // Class.forName("com.mysql.cj.jdbc.Driver"); // ドライバクラスを明示的にロード
        // または
        // DriverManager.registerDriver(new com.mysql.cj.jdbc.Driver());
    }
}
\`\`\`

### Connectionの主要メソッド

\`\`\`java
import java.sql.*;

public class ConnectionMethodsDemo {
    public static void main(String[] args) throws SQLException {
        Connection conn = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/sampledb", "root", "password");

        // メタデータの取得
        DatabaseMetaData metaData = conn.getMetaData();
        System.out.println("DB製品名: " + metaData.getDatabaseProductName());
        System.out.println("DBバージョン: " + metaData.getDatabaseProductVersion());
        System.out.println("JDBCドライバ: " + metaData.getDriverName());

        // カタログ（データベース名）の取得・設定
        System.out.println("カタログ: " + conn.getCatalog());
        conn.setCatalog("anotherdb");

        // スキーマの取得
        System.out.println("スキーマ: " + conn.getSchema());

        // 自動コミットの確認・変更
        System.out.println("自動コミット: " + conn.getAutoCommit()); // デフォルトtrue
        conn.setAutoCommit(false); // トランザクション手動管理

        // 接続状態の確認
        System.out.println("クローズ済み: " + conn.isClosed());

        // ステートメントの作成
        Statement stmt = conn.createStatement();
        PreparedStatement pstmt = conn.prepareStatement("SELECT * FROM users WHERE id = ?");
        CallableStatement cstmt = conn.prepareCall("{call myProcedure(?)}");

        conn.close();
    }
}
\`\`\`

### DataSourceによる接続（参考）

実運用では \`DriverManager\` の代わりに \`DataSource\` を使って接続プールを管理するのが一般的です。

\`\`\`java
import javax.sql.DataSource;

public class DataSourceDemo {
    // DataSourceはインターフェース。実装はDBベンダーやフレームワークが提供
    // 例: HikariCP, Apache DBCP, C3P0

    // DataSourceのメリット:
    // - 接続プールにより接続の再利用が可能（パフォーマンス向上）
    // - アプリケーションサーバーでJNDI経由で管理できる
    // - 接続設定をアプリケーションコードから分離できる

    // 使い方の概要（HikariCPの例）
    // HikariDataSource ds = new HikariDataSource();
    // ds.setJdbcUrl("jdbc:mysql://localhost:3306/sampledb");
    // ds.setUsername("root");
    // ds.setPassword("password");
    // ds.setMaximumPoolSize(10);
    // Connection conn = ds.getConnection();
}
\`\`\`

### 試験のポイント

- \`DriverManager.getConnection()\` には3つのオーバーロードがある
- JDBC 4.0以降、ドライバは自動ロードされる（\`Class.forName()\` は不要）
- \`Connection\` はデフォルトで自動コミットモード（\`autoCommit = true\`）
- \`Connection\`、\`Statement\`、\`ResultSet\` はすべて \`AutoCloseable\`
- \`getConnection()\` で接続できない場合は \`SQLException\` がスローされる`,
    },
    {
      id: "24-3",
      title: "PreparedStatementとクエリ実行",
      content: `## PreparedStatementとクエリ実行

\`PreparedStatement\` はパラメータ化されたSQL文を実行するためのインターフェースです。
\`Statement\` と比較して、SQLインジェクション対策、パフォーマンス向上、型安全性の点で優れています。

### StatementとPreparedStatementの比較

\`\`\`java
import java.sql.*;

public class StatementVsPrepared {
    public static void main(String[] args) throws SQLException {
        Connection conn = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/sampledb", "root", "password");

        // Statement: SQL文を文字列連結で構築（非推奨）
        Statement stmt = conn.createStatement();
        String name = "田中"; // ユーザー入力
        // SQLインジェクションの危険がある！
        ResultSet rs1 = stmt.executeQuery(
            "SELECT * FROM users WHERE name = '" + name + "'");

        // PreparedStatement: パラメータをプレースホルダで指定（推奨）
        PreparedStatement pstmt = conn.prepareStatement(
            "SELECT * FROM users WHERE name = ?");
        pstmt.setString(1, name); // パラメータインデックスは1から始まる
        ResultSet rs2 = pstmt.executeQuery();
        // SQLインジェクション対策になる！

        conn.close();
    }
}
\`\`\`

### PreparedStatementのパラメータ設定

\`\`\`java
import java.sql.*;
import java.time.LocalDate;

public class PreparedStatementParams {
    public static void main(String[] args) throws SQLException {
        Connection conn = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/sampledb", "root", "password");

        String sql = "INSERT INTO employees (name, age, salary, hire_date, active) "
                   + "VALUES (?, ?, ?, ?, ?)";
        PreparedStatement pstmt = conn.prepareStatement(sql);

        // パラメータインデックスは1から始まる
        pstmt.setString(1, "山田太郎");          // 文字列
        pstmt.setInt(2, 30);                     // 整数
        pstmt.setDouble(3, 450000.0);            // 浮動小数点
        pstmt.setDate(4, Date.valueOf(LocalDate.of(2024, 4, 1))); // 日付
        pstmt.setBoolean(5, true);               // 真偽値

        // NULL値の設定
        // pstmt.setNull(3, Types.DOUBLE);

        // 主な setter メソッド:
        // setString(int, String)
        // setInt(int, int)
        // setLong(int, long)
        // setDouble(int, double)
        // setFloat(int, float)
        // setBigDecimal(int, BigDecimal)
        // setDate(int, java.sql.Date)
        // setTime(int, java.sql.Time)
        // setTimestamp(int, java.sql.Timestamp)
        // setBoolean(int, boolean)
        // setObject(int, Object)
        // setNull(int, int sqlType)

        int rowsInserted = pstmt.executeUpdate();
        System.out.println(rowsInserted + "行挿入されました");

        conn.close();
    }
}
\`\`\`

### SQL実行メソッドの使い分け

\`\`\`java
import java.sql.*;

public class ExecuteMethodsDemo {
    public static void main(String[] args) throws SQLException {
        Connection conn = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/sampledb", "root", "password");

        // executeQuery(): SELECT文に使用。ResultSetを返す
        PreparedStatement selectStmt = conn.prepareStatement(
            "SELECT * FROM users WHERE age > ?");
        selectStmt.setInt(1, 20);
        ResultSet rs = selectStmt.executeQuery();
        while (rs.next()) {
            System.out.println(rs.getString("name"));
        }

        // executeUpdate(): INSERT, UPDATE, DELETE, DDLに使用。影響行数を返す
        PreparedStatement updateStmt = conn.prepareStatement(
            "UPDATE users SET age = ? WHERE name = ?");
        updateStmt.setInt(1, 31);
        updateStmt.setString(2, "田中");
        int affectedRows = updateStmt.executeUpdate();
        System.out.println("更新行数: " + affectedRows);

        // execute(): 任意のSQLに使用。戻り値がResultSetかどうかをbooleanで返す
        PreparedStatement anyStmt = conn.prepareStatement("SELECT * FROM users");
        boolean hasResultSet = anyStmt.execute();
        if (hasResultSet) {
            ResultSet rs2 = anyStmt.getResultSet();
            // ResultSetを処理
        } else {
            int count = anyStmt.getUpdateCount();
            System.out.println("更新行数: " + count);
        }

        conn.close();
    }
}
\`\`\`

### バッチ処理

大量のINSERT/UPDATEを効率的に実行するにはバッチ処理を使います。

\`\`\`java
import java.sql.*;

public class BatchDemo {
    public static void main(String[] args) throws SQLException {
        Connection conn = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/sampledb", "root", "password");
        conn.setAutoCommit(false); // トランザクション手動管理

        PreparedStatement pstmt = conn.prepareStatement(
            "INSERT INTO products (name, price) VALUES (?, ?)");

        String[][] data = {
            {"商品A", "1000"}, {"商品B", "2000"}, {"商品C", "3000"}
        };

        for (String[] row : data) {
            pstmt.setString(1, row[0]);
            pstmt.setInt(2, Integer.parseInt(row[1]));
            pstmt.addBatch(); // バッチに追加
        }

        int[] results = pstmt.executeBatch(); // バッチを一括実行
        System.out.println("バッチ結果: " + java.util.Arrays.toString(results));

        conn.commit();
        conn.close();
    }
}
\`\`\`

### 試験のポイント

- \`PreparedStatement\` のパラメータインデックスは **1** から始まる（0ではない）
- \`executeQuery()\` は \`ResultSet\` を返す（SELECT用）
- \`executeUpdate()\` は影響行数（int）を返す（INSERT/UPDATE/DELETE/DDL用）
- \`execute()\` は \`boolean\` を返す（\`true\` なら \`getResultSet()\`、\`false\` なら \`getUpdateCount()\`）
- \`SELECT\` に \`executeUpdate()\` を使うと \`SQLException\` がスローされる`,
    },
    {
      id: "24-4",
      title: "ResultSetの操作",
      content: `## ResultSetの操作

\`ResultSet\` はSELECTクエリの実行結果を保持するオブジェクトです。
カーソルを使って行を移動し、各列の値を取得します。

### 基本的なResultSetの操作

\`\`\`java
import java.sql.*;

public class ResultSetBasic {
    public static void main(String[] args) throws SQLException {
        Connection conn = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/sampledb", "root", "password");
        Statement stmt = conn.createStatement();
        ResultSet rs = stmt.executeQuery("SELECT id, name, age, salary FROM employees");

        // カーソルは最初、最初の行の前を指している
        // next() で次の行に移動（行がある場合はtrueを返す）
        while (rs.next()) {
            // 列名で取得
            int id = rs.getInt("id");
            String name = rs.getString("name");
            int age = rs.getInt("age");
            double salary = rs.getDouble("salary");

            // 列インデックスでも取得可能（1から始まる）
            // int id = rs.getInt(1);
            // String name = rs.getString(2);

            System.out.printf("ID=%d, Name=%s, Age=%d, Salary=%.0f%n",
                id, name, age, salary);
        }

        rs.close();
        stmt.close();
        conn.close();
    }
}
\`\`\`

### ResultSetのgetterメソッド

\`\`\`java
import java.sql.*;
import java.math.BigDecimal;

public class ResultSetGetters {
    public static void main(String[] args) throws SQLException {
        Connection conn = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/sampledb", "root", "password");
        Statement stmt = conn.createStatement();
        ResultSet rs = stmt.executeQuery("SELECT * FROM employees WHERE id = 1");

        if (rs.next()) {
            // 各型に対応したgetterメソッド
            int intVal = rs.getInt("id");
            long longVal = rs.getLong("big_id");
            String strVal = rs.getString("name");
            double doubleVal = rs.getDouble("salary");
            float floatVal = rs.getFloat("rate");
            boolean boolVal = rs.getBoolean("active");
            BigDecimal decimalVal = rs.getBigDecimal("amount");

            // 日付・時刻型
            Date dateVal = rs.getDate("hire_date");
            Time timeVal = rs.getTime("start_time");
            Timestamp tsVal = rs.getTimestamp("created_at");

            // NULL値の判定
            rs.getInt("nullable_column");
            if (rs.wasNull()) {
                System.out.println("NULL値でした");
            }

            // getObject: 汎用的な取得（Object型で返る）
            Object obj = rs.getObject("name");
        }

        conn.close();
    }
}
\`\`\`

### スクロール可能なResultSet

デフォルトの \`ResultSet\` は前方向のみですが、スクロール可能なタイプを指定できます。

\`\`\`java
import java.sql.*;

public class ScrollableResultSet {
    public static void main(String[] args) throws SQLException {
        Connection conn = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/sampledb", "root", "password");

        // スクロール可能なStatementを作成
        Statement stmt = conn.createStatement(
            ResultSet.TYPE_SCROLL_INSENSITIVE, // スクロール方向、DB変更に非敏感
            ResultSet.CONCUR_READ_ONLY          // 読み取り専用
        );

        ResultSet rs = stmt.executeQuery("SELECT id, name FROM employees");

        // 最後の行に移動
        rs.last();
        System.out.println("最終行: " + rs.getString("name"));
        System.out.println("行数: " + rs.getRow());

        // 最初の行に移動
        rs.first();
        System.out.println("先頭行: " + rs.getString("name"));

        // 指定位置に移動（絶対位置）
        rs.absolute(3); // 3行目
        System.out.println("3行目: " + rs.getString("name"));

        // 相対移動
        rs.relative(-1); // 1行前に移動（2行目）
        System.out.println("2行目: " + rs.getString("name"));

        // 先頭の前に移動
        rs.beforeFirst();

        // 最終行の後に移動
        rs.afterLast();

        conn.close();
    }
}
\`\`\`

### ResultSetのタイプと並行性

\`\`\`java
import java.sql.*;

public class ResultSetTypes {
    // ResultSetのタイプ（スクロール方向）
    // TYPE_FORWARD_ONLY:       前方向のみ（デフォルト）
    // TYPE_SCROLL_INSENSITIVE: スクロール可能、DB変更に非敏感
    // TYPE_SCROLL_SENSITIVE:   スクロール可能、DB変更に敏感

    // ResultSetの並行性
    // CONCUR_READ_ONLY:  読み取り専用（デフォルト）
    // CONCUR_UPDATABLE:  更新可能

    public static void main(String[] args) throws SQLException {
        Connection conn = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/sampledb", "root", "password");

        // 更新可能なResultSet
        Statement stmt = conn.createStatement(
            ResultSet.TYPE_SCROLL_INSENSITIVE,
            ResultSet.CONCUR_UPDATABLE
        );

        ResultSet rs = stmt.executeQuery("SELECT id, name, age FROM employees");

        // ResultSetを通じて行を更新
        while (rs.next()) {
            if (rs.getString("name").equals("山田")) {
                rs.updateInt("age", 35);
                rs.updateRow(); // データベースに反映
            }
        }

        // ResultSetを通じて行を挿入
        rs.moveToInsertRow();
        rs.updateString("name", "新規社員");
        rs.updateInt("age", 25);
        rs.insertRow();
        rs.moveToCurrentRow(); // 元の位置に戻る

        conn.close();
    }
}
\`\`\`

### 試験のポイント

- \`ResultSet\` のカーソルは最初の行の**前**から始まる（\`next()\` で最初の行に移動）
- 列インデックスは **1** から始まる（0ではない）
- \`wasNull()\` は直前の \`getXxx()\` で取得した値がNULLかどうかを判定する
- デフォルトのResultSetは \`TYPE_FORWARD_ONLY\` かつ \`CONCUR_READ_ONLY\`
- \`absolute()\` と \`relative()\` はスクロール可能なResultSetでのみ使用可能`,
    },
    {
      id: "24-5",
      title: "トランザクション管理",
      content: `## トランザクション管理

トランザクションは、データベース操作をひとまとまりの処理単位として扱う仕組みです。
JDBCでは \`Connection\` オブジェクトを通じてトランザクションの開始・コミット・ロールバックを制御します。

### 自動コミットと手動コミット

\`\`\`java
import java.sql.*;

public class TransactionBasic {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/sampledb";

        try (Connection conn = DriverManager.getConnection(url, "root", "password")) {
            // デフォルトでは自動コミット（各SQL文が即座にコミットされる）
            System.out.println("自動コミット: " + conn.getAutoCommit()); // true

            // 手動コミットに切り替え（トランザクション開始）
            conn.setAutoCommit(false);

            try {
                PreparedStatement pstmt1 = conn.prepareStatement(
                    "UPDATE accounts SET balance = balance - ? WHERE id = ?");
                pstmt1.setInt(1, 10000);
                pstmt1.setInt(2, 1);
                pstmt1.executeUpdate();

                PreparedStatement pstmt2 = conn.prepareStatement(
                    "UPDATE accounts SET balance = balance + ? WHERE id = ?");
                pstmt2.setInt(1, 10000);
                pstmt2.setInt(2, 2);
                pstmt2.executeUpdate();

                // 両方成功したらコミット
                conn.commit();
                System.out.println("送金成功: トランザクションをコミットしました");

            } catch (SQLException e) {
                // エラーが発生したらロールバック
                conn.rollback();
                System.out.println("送金失敗: トランザクションをロールバックしました");
                e.printStackTrace();
            }

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}
\`\`\`

### ACID特性

トランザクションは以下のACID特性を満たす必要があります。

| 特性 | 英語 | 説明 |
|:---|:---|:---|
| 原子性 | Atomicity | トランザクション内の操作は全て成功するか全て失敗する |
| 一貫性 | Consistency | トランザクション前後でデータの整合性が保たれる |
| 独立性 | Isolation | 同時実行されるトランザクションが互いに影響しない |
| 永続性 | Durability | コミットされたデータは永続的に保存される |

### セーブポイント

トランザクション内の特定の地点にセーブポイントを設定し、部分的なロールバックが可能です。

\`\`\`java
import java.sql.*;

public class SavepointDemo {
    public static void main(String[] args) {
        try (Connection conn = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/sampledb", "root", "password")) {

            conn.setAutoCommit(false);

            Statement stmt = conn.createStatement();

            // 操作1: 正常に実行
            stmt.executeUpdate(
                "INSERT INTO orders (product, quantity) VALUES ('商品A', 10)");

            // セーブポイントを設定
            Savepoint sp = conn.setSavepoint("afterOrder1");

            try {
                // 操作2: エラーが発生する可能性がある処理
                stmt.executeUpdate(
                    "INSERT INTO orders (product, quantity) VALUES ('商品B', -1)");
                // 数量が不正で例外が発生した場合...

            } catch (SQLException e) {
                // セーブポイントまでロールバック（操作1は保持される）
                conn.rollback(sp);
                System.out.println("セーブポイントまでロールバック");

                // 代替処理
                stmt.executeUpdate(
                    "INSERT INTO orders (product, quantity) VALUES ('商品B', 1)");
            }

            // セーブポイントの解放（任意）
            conn.releaseSavepoint(sp);

            // 最終的にコミット
            conn.commit();
            System.out.println("トランザクション完了");

        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}
\`\`\`

### トランザクション分離レベル

複数のトランザクションが同時に実行されるときの動作を制御します。

\`\`\`java
import java.sql.*;

public class IsolationLevelDemo {
    public static void main(String[] args) throws SQLException {
        Connection conn = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/sampledb", "root", "password");

        // 現在の分離レベルを取得
        int level = conn.getTransactionIsolation();

        // 分離レベルの設定
        conn.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED);

        conn.close();
    }
}
\`\`\`

| 分離レベル | 定数 | ダーティリード | 非再現リード | ファントムリード |
|:---|:---|:---:|:---:|:---:|
| READ UNCOMMITTED | \`TRANSACTION_READ_UNCOMMITTED\` | 発生する | 発生する | 発生する |
| READ COMMITTED | \`TRANSACTION_READ_COMMITTED\` | 防止 | 発生する | 発生する |
| REPEATABLE READ | \`TRANSACTION_REPEATABLE_READ\` | 防止 | 防止 | 発生する |
| SERIALIZABLE | \`TRANSACTION_SERIALIZABLE\` | 防止 | 防止 | 防止 |

\`\`\`java
// ダーティリード: 他のトランザクションの未コミットデータを読み取る
// 非再現リード: 同じSELECTを2回実行して異なる結果を得る（他がUPDATE/DELETE）
// ファントムリード: 同じSELECTを2回実行して行数が変わる（他がINSERT）

// 分離レベルが高いほどデータの整合性は高いが、並行性能は低下する
// 一般的にはREAD COMMITTEDが多く使われる
\`\`\`

### 試験のポイント

- デフォルトは自動コミットモード（\`autoCommit = true\`）
- 手動コミットにするには \`conn.setAutoCommit(false)\` を呼ぶ
- \`commit()\` で確定、\`rollback()\` で取り消し
- セーブポイントを使えばトランザクションの一部だけロールバック可能
- 4つのトランザクション分離レベルと、各レベルで防止できる現象を理解すること
- 自動コミットモードで \`commit()\` や \`rollback()\` を呼んでも \`SQLException\` はスローされない`,
    },
  ],
};
