import { Exercise } from "@/types/exercise";

export const chapter24Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "24-mc-1",
    question:
      "JDBCのDriverManagerについて正しい説明をすべて選びなさい。",
    options: [
      "DriverManager.getConnection()はConnectionオブジェクトを返す",
      "JDBC 4.0以降、ドライバの明示的なロード（Class.forName()）は不要である",
      "DriverManagerはコネクションプーリングの機能を提供する",
      "getConnection()にはURL、ユーザー名、パスワードを指定できる",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "DriverManager.getConnection()はデータベースへの接続を確立しConnectionオブジェクトを返します。JDBC 4.0以降はServiceLoaderメカニズムにより自動的にドライバがロードされるため、Class.forName()は不要です。コネクションプーリングはDriverManagerではなく、DataSourceが提供する機能です。",
  },
  {
    type: "multiple_choice",
    id: "24-mc-2",
    question:
      "PreparedStatementについて正しい説明をすべて選びなさい。",
    options: [
      "SQLインジェクション攻撃を防ぐのに有効である",
      "パラメータのインデックスは0から始まる",
      "同じPreparedStatementを異なるパラメータで複数回実行できる",
      "プリコンパイルされたSQL文を使用するため、パフォーマンスが向上する可能性がある",
    ],
    correctIndexes: [0, 2, 3],
    explanation:
      "PreparedStatementはパラメータ化されたSQL文を使用するため、SQLインジェクション対策として有効です。パラメータのインデックスは0ではなく1から始まります。プリコンパイルされるため繰り返し実行時のパフォーマンスが向上し、同じインスタンスをパラメータを変えて再利用できます。",
  },
  {
    type: "multiple_choice",
    id: "24-mc-3",
    question:
      "次のコードについて正しいものはどれですか？\n```java\ntry (Connection conn = DriverManager.getConnection(url, user, pass);\n     PreparedStatement ps = conn.prepareStatement(\n         \"SELECT * FROM users WHERE age > ?\")) {\n    ps.setInt(1, 20);\n    ResultSet rs = ps.executeQuery();\n    while (rs.next()) {\n        System.out.println(rs.getString(\"name\"));\n    }\n}\n```",
    options: [
      "try-with-resourcesでConnectionとPreparedStatementが自動クローズされる",
      "ResultSetもtry-with-resourcesで明示的にクローズする必要がある",
      "ps.setInt(0, 20)とすべきである",
      "rs.next()は最初のレコードをスキップする",
    ],
    correctIndexes: [0],
    explanation:
      "ConnectionとPreparedStatementはAutoCloseableを実装しているため、try-with-resourcesで自動クローズされます。PreparedStatementがクローズされるとそれに関連するResultSetも自動的にクローズされるため、明示的なクローズは不要です（ただし明示的にクローズするのもよい慣行です）。パラメータインデックスは1から始まります。rs.next()はカーソルを次の行に移動し、最初の呼び出しで最初の行に移動します。",
  },
  {
    type: "multiple_choice",
    id: "24-mc-4",
    question:
      "JDBCのトランザクション管理について正しいものをすべて選びなさい。",
    options: [
      "デフォルトではauto-commitモードが有効である",
      "conn.setAutoCommit(false)でトランザクションを手動管理できる",
      "conn.rollback()は最後のcommit()以降の変更を取り消す",
      "commit()の後にrollback()を呼ぶと、commit済みの変更も取り消される",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "JDBCのデフォルトではauto-commitモードが有効で、各SQL文が即座にコミットされます。setAutoCommit(false)で手動管理に切り替え、明示的にcommit()またはrollback()を呼ぶ必要があります。rollback()は最後のcommit()以降の変更を取り消しますが、commit()済みの変更は取り消せません。",
  },
  {
    type: "multiple_choice",
    id: "24-mc-5",
    question:
      "ResultSetのカーソル操作について正しいものはどれですか？\n```java\nResultSet rs = ps.executeQuery();\n```",
    options: [
      "ResultSetのカーソルは最初の行の前に位置している",
      "rs.getInt(1)で最初の行のデータを即座に取得できる",
      "rs.next()がfalseを返した場合、それ以上のデータはない",
      "カラムのインデックスは0から始まる",
    ],
    correctIndexes: [0, 2],
    explanation:
      "ResultSetのカーソルは最初、先頭行の前に位置しています。そのため、データを取得する前にrs.next()を呼んでカーソルを最初の行に移動する必要があります。rs.next()がfalseを返した場合はデータがありません。ResultSetのカラムインデックスは1から始まります（0ではありません）。",
  },
  {
    type: "fill_in_blank",
    id: "24-fb-1",
    description:
      "JDBCを使ってデータベースに接続し、PreparedStatementでINSERT文を実行するコードを完成させてください。",
    code: `String url = "jdbc:mysql://localhost:3306/mydb";
Connection conn = DriverManager.______(url, "user", "pass");
PreparedStatement ps = conn.______("INSERT INTO users (name, age) VALUES (?, ?)");
ps.setString(__, "太郎");
ps.setInt(__, 25);
int rows = ps.______();`,
    blanks: [
      { id: "b1", acceptedAnswers: ["getConnection"] },
      { id: "b2", acceptedAnswers: ["prepareStatement"] },
      { id: "b3", acceptedAnswers: ["1"] },
      { id: "b4", acceptedAnswers: ["2"] },
      { id: "b5", acceptedAnswers: ["executeUpdate"] },
    ],
    explanation:
      "DriverManager.getConnection()でデータベースに接続します。conn.prepareStatement()でプリコンパイルされたSQL文を準備します。パラメータは1から順に設定し、INSERT/UPDATE/DELETE文の実行にはexecuteUpdate()を使います。executeUpdate()は影響を受けた行数を返します。",
  },
  {
    type: "fill_in_blank",
    id: "24-fb-2",
    description:
      "トランザクションを使ってデータベース操作を行い、エラー時にロールバックするコードを完成させてください。",
    code: `Connection conn = DriverManager.getConnection(url, user, pass);
conn.______(false);
try {
    // SQL実行
    ps1.executeUpdate();
    ps2.executeUpdate();
    conn.______();
} catch (SQLException e) {
    conn.______();
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["setAutoCommit"] },
      { id: "b2", acceptedAnswers: ["commit"] },
      { id: "b3", acceptedAnswers: ["rollback"] },
    ],
    explanation:
      "conn.setAutoCommit(false)で自動コミットを無効にし、手動トランザクション管理を開始します。すべてのSQL操作が成功したらconn.commit()でコミットし、例外が発生した場合はconn.rollback()で変更を取り消します。これによりトランザクションのアトミック性（全部成功か全部失敗か）を保証できます。",
  },
  {
    type: "fill_in_blank",
    id: "24-fb-3",
    description:
      "ResultSetからデータを読み取って表示するコードを完成させてください。",
    code: `PreparedStatement ps = conn.prepareStatement("SELECT id, name FROM users");
ResultSet rs = ps.______();
while (rs.______()) {
    int id = rs.______(1);
    String name = rs.______("name");
    System.out.println(id + ": " + name);
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["executeQuery"] },
      { id: "b2", acceptedAnswers: ["next"] },
      { id: "b3", acceptedAnswers: ["getInt"] },
      { id: "b4", acceptedAnswers: ["getString"] },
    ],
    explanation:
      "SELECT文の実行にはexecuteQuery()を使い、ResultSetが返されます。rs.next()でカーソルを次の行に移動し、行が存在すればtrueを返します。getInt()やgetString()でカラムの値を取得できます。カラムはインデックス（1始まり）またはカラム名で指定できます。",
  },
  {
    type: "code_writing",
    id: "24-cw-1",
    description:
      "JDBCを使って、usersテーブルからage（年齢）が18以上のユーザーのnameとageを取得して表示するプログラムを書いてください。try-with-resourcesを使用し、PreparedStatementでパラメータバインドを行うこと。",
    starterCode: `import java.sql.*;

public class UserSearch {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/mydb";
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "太郎: 25\n花子: 30",
    keywords: ["PreparedStatement", "ResultSet", "try", "setInt", "executeQuery"],
    sampleAnswer: `import java.sql.*;

public class UserSearch {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/mydb";
        try (Connection conn = DriverManager.getConnection(url, "user", "pass");
             PreparedStatement ps = conn.prepareStatement(
                 "SELECT name, age FROM users WHERE age >= ?")) {
            ps.setInt(1, 18);
            try (ResultSet rs = ps.executeQuery()) {
                while (rs.next()) {
                    String name = rs.getString("name");
                    int age = rs.getInt("age");
                    System.out.println(name + ": " + age);
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}`,
    explanation:
      "try-with-resourcesでConnectionとPreparedStatementを自動クローズします。PreparedStatementの「?」プレースホルダにsetInt(1, 18)で値をバインドします。executeQuery()でSELECT文を実行し、ResultSetで結果を繰り返し処理します。この方法によりSQLインジェクションを防ぎつつ、リソースの確実な解放を保証します。",
  },
  {
    type: "code_writing",
    id: "24-cw-2",
    description:
      "JDBCのトランザクションを使って、銀行口座間の送金処理を実装してください。accountsテーブルにはid（INT）とbalance（INT）カラムがあります。口座Aから口座Bへ1000円を送金し、どちらかの更新が失敗した場合はロールバックしてください。",
    starterCode: `import java.sql.*;

public class Transfer {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/bank";
        // ここにコードを書いてください

    }
}`,
    keywords: ["setAutoCommit", "commit", "rollback", "PreparedStatement", "executeUpdate"],
    sampleAnswer: `import java.sql.*;

public class Transfer {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/bank";
        try (Connection conn = DriverManager.getConnection(url, "user", "pass")) {
            conn.setAutoCommit(false);
            try (PreparedStatement psWithdraw = conn.prepareStatement(
                     "UPDATE accounts SET balance = balance - ? WHERE id = ?");
                 PreparedStatement psDeposit = conn.prepareStatement(
                     "UPDATE accounts SET balance = balance + ? WHERE id = ?")) {

                psWithdraw.setInt(1, 1000);
                psWithdraw.setInt(2, 1); // 口座A
                psWithdraw.executeUpdate();

                psDeposit.setInt(1, 1000);
                psDeposit.setInt(2, 2); // 口座B
                psDeposit.executeUpdate();

                conn.commit();
                System.out.println("送金完了");
            } catch (SQLException e) {
                conn.rollback();
                System.out.println("送金失敗。ロールバックしました");
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}`,
    explanation:
      "トランザクション管理のパターンとして、まずsetAutoCommit(false)で自動コミットを無効にします。2つのUPDATE文（出金と入金）を実行し、両方成功した場合のみcommit()します。例外が発生した場合はcatch節でrollback()を呼んで両方の変更を取り消します。これにより、出金だけ成功して入金が失敗するような不整合を防ぎます。",
  },
  // ===== 以下、追加問題（15問） =====
  {
    type: "multiple_choice",
    id: "24-mc-6",
    question:
      "Statement、PreparedStatement、CallableStatementの関係について正しいものをすべて選びなさい。",
    options: [
      "PreparedStatementはStatementのサブインターフェースである",
      "CallableStatementはPreparedStatementのサブインターフェースである",
      "CallableStatementはストアドプロシージャの呼び出しに使用する",
      "Statementはパラメータ化されたSQLをサポートする",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "JDBCのStatement階層は Statement → PreparedStatement → CallableStatement です。PreparedStatementはStatementを拡張してパラメータバインドをサポートします。CallableStatementはPreparedStatementを拡張してストアドプロシージャの呼び出し（{call proc_name(?)}構文）をサポートします。Statementはパラメータ化をサポートせず、SQL文字列を直接指定するため、SQLインジェクションのリスクがあります。",
  },
  {
    type: "multiple_choice",
    id: "24-mc-7",
    question:
      "ResultSetのスクロール可能性とデータ更新について正しいものをすべて選びなさい。",
    options: [
      "TYPE_FORWARD_ONLYはデフォルトのResultSetタイプで、前方にのみスクロールできる",
      "TYPE_SCROLL_INSENSITIVEはデータベースの変更を反映しないスクロール可能なResultSetである",
      "CONCUR_UPDATABLEを指定するとResultSetを通じてデータを更新できる",
      "すべてのJDBCドライバがスクロール可能なResultSetをサポートしている",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "ResultSetにはTYPE_FORWARD_ONLY（デフォルト）、TYPE_SCROLL_INSENSITIVE、TYPE_SCROLL_SENSITIVEの3タイプがあります。SCROLL_INSENSITIVEはスクロール可能ですがDB変更を反映しません。SCROLL_SENSITIVEはDB変更を反映します。CONCUR_UPDATABLEを指定するとupdateRow()やinsertRow()でResultSetから直接更新可能です。ただし、これらの機能はドライバやDBによってサポート状況が異なります。",
  },
  {
    type: "multiple_choice",
    id: "24-mc-8",
    question:
      "次のコードの実行時に何が起こりますか？\n```java\nConnection conn = DriverManager.getConnection(url, user, pass);\nPreparedStatement ps = conn.prepareStatement(\n    \"SELECT * FROM users WHERE name = ?\");\nResultSet rs = ps.executeQuery();\n```",
    options: [
      "パラメータを設定せずにexecuteQuery()を呼んだため、SQLExceptionがスローされる",
      "パラメータがNULLとして扱われ、name = NULLの結果が返る",
      "空のResultSetが返る",
      "コンパイルエラーが発生する",
    ],
    correctIndexes: [0],
    explanation:
      "PreparedStatementのパラメータ（?プレースホルダ）にsetXxx()で値を設定せずにexecuteQuery()を呼び出すと、SQLExceptionがスローされます。すべてのパラメータに値を設定してからexecute系メソッドを呼ぶ必要があります。パラメータをNULLにしたい場合は、明示的にps.setNull(1, Types.VARCHAR)を呼びます。",
  },
  {
    type: "multiple_choice",
    id: "24-mc-9",
    question:
      "Savepointについて正しい説明をすべて選びなさい。",
    options: [
      "Savepointはトランザクション内の中間地点をマークする",
      "conn.setSavepoint()でセーブポイントを作成できる",
      "conn.rollback(savepoint)で特定のセーブポイントまでロールバックできる",
      "セーブポイントへのロールバック後、トランザクション全体がロールバックされる",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "Savepointはトランザクション内の中間ポイントをマークし、部分的なロールバックを可能にします。conn.setSavepoint()またはconn.setSavepoint(\"名前\")で作成し、conn.rollback(savepoint)でそのポイントまで戻せます。セーブポイントへのロールバック後もトランザクション自体は継続し、追加のSQL実行やcommit()/rollback()が可能です。トランザクション全体がロールバックされるのはconn.rollback()（引数なし）の場合です。",
  },
  {
    type: "multiple_choice",
    id: "24-mc-10",
    question:
      "バッチ処理（batch processing）について正しいものをすべて選びなさい。",
    options: [
      "addBatch()でSQL文をバッチに追加できる",
      "executeBatch()はint配列を返し、各SQL文の影響行数を示す",
      "PreparedStatementでもバッチ処理が使用できる",
      "バッチ処理は1文ずつ実行するよりパフォーマンスが常に同じである",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "バッチ処理は複数のSQL文をまとめて送信することでネットワークラウンドトリップを減らし、パフォーマンスを大幅に向上させます。PreparedStatementではパラメータを設定してaddBatch()を呼び、executeBatch()で一括実行します。executeBatch()は各SQL文の影響行数を表すint配列を返します。大量のINSERTやUPDATE操作で特に効果的です。",
  },
  {
    type: "multiple_choice",
    id: "24-mc-11",
    question:
      "DataSourceについて正しい説明をすべて選びなさい。",
    options: [
      "DataSourceはDriverManagerの代替として推奨される接続取得方法である",
      "DataSourceはコネクションプーリングをサポートできる",
      "DataSourceはJNDIを通じて取得するのが一般的である",
      "DataSourceはjava.sqlパッケージに含まれる",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "DataSourceはjavax.sqlパッケージ（java.sqlではない）に含まれ、DriverManagerよりも推奨される接続取得方法です。コネクションプーリングや分散トランザクションをサポートでき、JNDI（Java Naming and Directory Interface）を通じてルックアップするのが一般的です。アプリケーションサーバーやSpring等のフレームワークでDataSourceを設定し、コード内でJNDI名で取得するパターンが標準的です。",
  },
  {
    type: "multiple_choice",
    id: "24-mc-12",
    question:
      "トランザクション分離レベルについて正しいものをすべて選びなさい。",
    options: [
      "READ_UNCOMMITTEDはダーティリードを許容する最も低い分離レベルである",
      "READ_COMMITTEDはコミット済みデータのみ読み取る",
      "REPEATABLE_READは同一トランザクション内で同じデータの再読み取りを保証する",
      "SERIALIZABLEは最も高い分離レベルだが、パフォーマンスへの影響が最も小さい",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "トランザクション分離レベルは低い順にREAD_UNCOMMITTED、READ_COMMITTED、REPEATABLE_READ、SERIALIZABLEです。READ_UNCOMMITTEDは他のトランザクションの未コミットデータを読める（ダーティリード）。READ_COMMITTEDはコミット済みのみ読める。REPEATABLE_READは同一データの再読み取りで同じ結果を保証。SERIALIZABLEは最も安全ですが、ロックが多くパフォーマンスへの影響が最も大きいです。conn.setTransactionIsolation()で設定します。",
  },
  {
    type: "multiple_choice",
    id: "24-mc-13",
    question:
      "ResultSetMetaDataについて正しいものをすべて選びなさい。",
    options: [
      "ResultSetからgetMetaData()で取得できる",
      "getColumnCount()でカラム数を取得できる",
      "getColumnName()でカラム名を取得できる",
      "getColumnType()でカラムのJDBC型（java.sql.Types）を取得できる",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "ResultSetMetaDataはResultSet.getMetaData()で取得でき、結果セットの構造（メタデータ）を動的に調べるために使います。getColumnCount()でカラム数、getColumnName(int)でカラム名、getColumnType(int)でJDBC型（Types.INTEGER, Types.VARCHAR等）、getColumnTypeName(int)でDB固有の型名を取得できます。汎用的なSQL実行ツールやORMフレームワークの実装に活用されます。",
  },
  {
    type: "fill_in_blank",
    id: "24-fb-4",
    description:
      "PreparedStatementのバッチ処理を使って、複数のINSERTをまとめて実行するコードを完成させてください。",
    code: `PreparedStatement ps = conn.prepareStatement(
    "INSERT INTO products (name, price) VALUES (?, ?)");

String[] names = {"りんご", "みかん", "バナナ"};
int[] prices = {100, 80, 120};

for (int i = 0; i < names.length; i++) {
    ps.setString(1, names[i]);
    ps.setInt(2, prices[i]);
    ps.______();  // バッチに追加
}

int[] results = ps.______();  // バッチ一括実行`,
    blanks: [
      { id: "b1", acceptedAnswers: ["addBatch"] },
      { id: "b2", acceptedAnswers: ["executeBatch"] },
    ],
    explanation:
      "addBatch()は現在のパラメータセットをバッチキューに追加します。ループでパラメータを設定→addBatch()を繰り返し、最後にexecuteBatch()で全SQL文を一括送信・実行します。executeBatch()は各SQL文の影響行数を配列で返します。個別にexecuteUpdate()を呼ぶよりもネットワークオーバーヘッドが大幅に削減されます。",
  },
  {
    type: "fill_in_blank",
    id: "24-fb-5",
    description:
      "CallableStatementを使ってストアドプロシージャを呼び出すコードを完成させてください。プロシージャは引数で受け取った値を2倍にして返します。",
    code: `CallableStatement cs = conn.______("{call double_value(?, ?)}");
cs.setInt(1, 21);
cs.________(2, Types.INTEGER);  // OUTパラメータの登録
cs.______();
int result = cs.getInt(2);
System.out.println("結果: " + result); // 結果: 42`,
    blanks: [
      { id: "b1", acceptedAnswers: ["prepareCall"] },
      { id: "b2", acceptedAnswers: ["registerOutParameter"] },
      { id: "b3", acceptedAnswers: ["execute"] },
    ],
    explanation:
      "CallableStatementはconn.prepareCall()で作成し、{call プロシージャ名(?, ?)}の形式でSQL文を指定します。INパラメータはsetXxx()で設定し、OUTパラメータはregisterOutParameter()でJDBC型を登録する必要があります。execute()でプロシージャを実行し、getXxx()でOUTパラメータの値を取得します。",
  },
  {
    type: "fill_in_blank",
    id: "24-fb-6",
    description:
      "ResultSetMetaDataを使って、クエリ結果のカラム情報を動的に取得するコードを完成させてください。",
    code: `ResultSet rs = ps.executeQuery();
ResultSetMetaData meta = rs.______();
int columnCount = meta.______();

// ヘッダー出力
for (int i = 1; i <= columnCount; i++) {
    System.out.print(meta.______(i) + "\\t");
}
System.out.println();

// データ出力
while (rs.next()) {
    for (int i = 1; i <= columnCount; i++) {
        System.out.print(rs.______(i) + "\\t");
    }
    System.out.println();
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["getMetaData"] },
      { id: "b2", acceptedAnswers: ["getColumnCount"] },
      { id: "b3", acceptedAnswers: ["getColumnName", "getColumnLabel"] },
      { id: "b4", acceptedAnswers: ["getString", "getObject"] },
    ],
    explanation:
      "ResultSet.getMetaData()でResultSetMetaDataを取得します。getColumnCount()でカラム数、getColumnName(i)でカラム名を取得できます。getColumnLabel(i)はSQLのAS句で指定した別名を返します。データの型が事前に分からない場合は、getString()やgetObject()で汎用的に値を取得できます。この手法は汎用クエリツールの実装に使われます。",
  },
  {
    type: "fill_in_blank",
    id: "24-fb-7",
    description:
      "Savepointを使った部分ロールバックのコードを完成させてください。",
    code: `conn.setAutoCommit(false);
try {
    ps1.executeUpdate(); // 操作1

    Savepoint sp = conn.______(\"操作1完了\");

    ps2.executeUpdate(); // 操作2（失敗する可能性）

    conn.commit();
} catch (SQLException e) {
    conn.______(sp); // セーブポイントまで戻す
    conn.______();   // 操作1はコミット
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["setSavepoint"] },
      { id: "b2", acceptedAnswers: ["rollback"] },
      { id: "b3", acceptedAnswers: ["commit"] },
    ],
    explanation:
      "conn.setSavepoint(\"名前\")でトランザクション内の中間地点をマークします。操作2で例外が発生した場合、conn.rollback(sp)でセーブポイントまでロールバックし、操作2の変更だけを取り消します。その後conn.commit()で操作1の変更をコミットできます。セーブポイントにより、トランザクション内の一部操作だけをロールバックする柔軟な制御が可能になります。",
  },
  {
    type: "code_writing",
    id: "24-cw-3",
    description:
      "JDBCのバッチ処理を使って、employeesテーブルに5人の社員データを一括挿入するプログラムを書いてください。テーブルにはname（VARCHAR）、department（VARCHAR）、salary（INT）のカラムがあります。トランザクション管理も行い、バッチの途中で失敗した場合はロールバックしてください。",
    starterCode: `import java.sql.*;

public class BatchInsert {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/company";
        // ここにコードを書いてください

    }
}`,
    keywords: ["addBatch", "executeBatch", "setAutoCommit", "commit", "rollback"],
    sampleAnswer: `import java.sql.*;

public class BatchInsert {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/company";
        String[][] employees = {
            {"田中", "開発部", "500000"},
            {"佐藤", "営業部", "450000"},
            {"鈴木", "人事部", "480000"},
            {"高橋", "開発部", "520000"},
            {"伊藤", "経理部", "460000"}
        };

        try (Connection conn = DriverManager.getConnection(url, "user", "pass");
             PreparedStatement ps = conn.prepareStatement(
                 "INSERT INTO employees (name, department, salary) VALUES (?, ?, ?)")) {

            conn.setAutoCommit(false);
            try {
                for (String[] emp : employees) {
                    ps.setString(1, emp[0]);
                    ps.setString(2, emp[1]);
                    ps.setInt(3, Integer.parseInt(emp[2]));
                    ps.addBatch();
                }
                int[] results = ps.executeBatch();
                conn.commit();
                System.out.println(results.length + "件のデータを挿入しました");
            } catch (SQLException e) {
                conn.rollback();
                System.out.println("バッチ処理失敗。ロールバックしました: " + e.getMessage());
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}`,
    explanation:
      "バッチ処理とトランザクション管理を組み合わせたパターンです。setAutoCommit(false)でトランザクションを手動管理し、addBatch()で各INSERTをバッチに追加、executeBatch()で一括実行します。全件成功した場合のみcommit()し、途中で失敗した場合はrollback()で全件取り消します。これにより、データの整合性を保ちつつ高パフォーマンスな一括挿入が実現できます。",
  },
  {
    type: "code_writing",
    id: "24-cw-4",
    description:
      "DatabaseMetaDataを使って、接続先データベースの情報（DB名、バージョン、ドライバ名）と、指定したテーブルのカラム情報を表示するプログラムを書いてください。",
    starterCode: `import java.sql.*;

public class DbInfo {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/mydb";
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "データベース: MySQL 8.0\nドライバ: MySQL Connector/J\nusersテーブルのカラム一覧:\n  id - INT\n  name - VARCHAR\n  age - INT",
    keywords: ["DatabaseMetaData", "getMetaData", "getColumns", "getDatabaseProductName"],
    sampleAnswer: `import java.sql.*;

public class DbInfo {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/mydb";
        try (Connection conn = DriverManager.getConnection(url, "user", "pass")) {
            DatabaseMetaData dbMeta = conn.getMetaData();

            System.out.println("データベース: " + dbMeta.getDatabaseProductName()
                + " " + dbMeta.getDatabaseProductVersion());
            System.out.println("ドライバ: " + dbMeta.getDriverName());

            System.out.println("usersテーブルのカラム一覧:");
            try (ResultSet columns = dbMeta.getColumns(null, null, "users", null)) {
                while (columns.next()) {
                    String colName = columns.getString("COLUMN_NAME");
                    String colType = columns.getString("TYPE_NAME");
                    System.out.println("  " + colName + " - " + colType);
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }
}`,
    explanation:
      "DatabaseMetaDataはConnection.getMetaData()で取得し、データベースやドライバの情報を提供します。getDatabaseProductName()やgetDatabaseProductVersion()でDB製品情報、getDriverName()でドライバ情報を取得できます。getColumns()はテーブルのカラム情報をResultSetとして返し、COLUMN_NAMEやTYPE_NAME等のメタ情報を参照できます。DBの種類に依存しない汎用ツールの開発に活用されます。",
  },
  {
    type: "code_writing",
    id: "24-cw-5",
    description:
      "RowSetのうち、JdbcRowSetを使ってデータベースからデータを取得するプログラムを書いてください。JdbcRowSetはJavaBeans規約に準拠した接続型RowSetです。URL、ユーザー名、パスワード、SQLコマンドを設定してexecute()で実行してください。",
    starterCode: `import javax.sql.rowset.*;

public class RowSetExample {
    public static void main(String[] args) {
        // ここにコードを書いてください

    }
}`,
    keywords: ["JdbcRowSet", "RowSetFactory", "setUrl", "setCommand", "execute"],
    sampleAnswer: `import javax.sql.rowset.*;

public class RowSetExample {
    public static void main(String[] args) {
        try {
            RowSetFactory factory = RowSetProvider.newFactory();
            try (JdbcRowSet jrs = factory.createJdbcRowSet()) {
                jrs.setUrl("jdbc:mysql://localhost:3306/mydb");
                jrs.setUsername("user");
                jrs.setPassword("pass");
                jrs.setCommand("SELECT id, name, age FROM users WHERE age >= ?");
                jrs.setInt(1, 20);
                jrs.execute();

                while (jrs.next()) {
                    System.out.println(jrs.getInt("id") + ": "
                        + jrs.getString("name") + " ("
                        + jrs.getInt("age") + "歳)");
                }
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}`,
    explanation:
      "RowSetはResultSetを拡張したインターフェースで、JavaBeans規約に準拠しています。RowSetProvider.newFactory()でRowSetFactoryを取得し、createJdbcRowSet()でJdbcRowSetを生成します。URL、ユーザー名、パスワード、SQLコマンドをプロパティとして設定し、execute()で接続・実行を一括で行います。JdbcRowSetはAutoCloseableを実装しているため、try-with-resourcesで使用できます。CachedRowSetは切断型で、接続を維持せずにデータを操作できる別の選択肢です。",
  },
];
