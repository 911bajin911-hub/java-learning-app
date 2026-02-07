import { Exercise } from "@/types/exercise";

export const chapter22Exercises: Exercise[] = [
  {
    type: "multiple_choice",
    id: "22-mc-1",
    question:
      "Javaでスレッドを生成する方法として正しいものはどれですか？（すべて選択）",
    options: [
      "Thread クラスを継承して run() メソッドをオーバーライドする",
      "Runnable インターフェースを実装して Thread のコンストラクタに渡す",
      "Callable インターフェースを実装して Thread のコンストラクタに渡す",
      "ラムダ式を Thread のコンストラクタに渡す",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "スレッドの生成方法は主に2つ：Threadクラスの継承とRunnableインターフェースの実装です。RunnableはSAM（Single Abstract Method）インターフェースなのでラムダ式でも記述できます。CallableはThreadのコンストラクタには直接渡せず、ExecutorServiceのsubmit()で使用します。Runnableの実装が推奨される理由は、Javaが単一継承のため、Threadを継承すると他のクラスを継承できなくなるからです。",
  },
  {
    type: "multiple_choice",
    id: "22-mc-2",
    question:
      "次のコードの実行結果として起こり得ることはどれですか？\n```java\npublic class Counter {\n    private int count = 0;\n    public void increment() { count++; }\n    public int getCount() { return count; }\n}\n\nCounter counter = new Counter();\nThread t1 = new Thread(() -> {\n    for (int i = 0; i < 1000; i++) counter.increment();\n});\nThread t2 = new Thread(() -> {\n    for (int i = 0; i < 1000; i++) counter.increment();\n});\nt1.start(); t2.start();\nt1.join(); t2.join();\nSystem.out.println(counter.getCount());\n```",
    options: [
      "常に2000が表示される",
      "2000以下の値が表示される可能性がある",
      "常に1000が表示される",
      "コンパイルエラーが発生する",
    ],
    correctIndexes: [1],
    explanation:
      "count++ はアトミックな操作ではなく、読み取り・加算・書き込みの3ステップで構成されます。2つのスレッドが同時にcount++を実行すると、競合状態（race condition）が発生し、一部のインクリメントが失われる可能性があります。これを防ぐにはsynchronizedキーワードやAtomicIntegerを使用します。",
  },
  {
    type: "multiple_choice",
    id: "22-mc-3",
    question:
      "synchronized キーワードに関する説明として正しいものはどれですか？（すべて選択）",
    options: [
      "メソッド全体に適用できる",
      "ブロック単位で適用できる",
      "static メソッドに適用した場合、クラスのClassオブジェクトのロックを取得する",
      "synchronized メソッド内から別の synchronized メソッドを呼び出すとデッドロックが発生する",
    ],
    correctIndexes: [0, 1, 2],
    explanation:
      "synchronizedはメソッド全体（synchronized void method()）またはブロック単位（synchronized(obj) { ... }）で適用できます。インスタンスメソッドではthisのロック、staticメソッドではClassオブジェクトのロックを取得します。Javaの組み込みロックは再入可能（reentrant）なので、同じスレッドが同じオブジェクトのロックを再取得してもデッドロックにはなりません。",
  },
  {
    type: "multiple_choice",
    id: "22-mc-4",
    question:
      "デッドロックが発生する条件として正しいものはどれですか？（すべて選択）",
    options: [
      "相互排他（Mutual Exclusion）：リソースは一度に1つのスレッドのみが使用できる",
      "保持と待機（Hold and Wait）：リソースを保持しながら別のリソースを待つ",
      "横取り不可（No Preemption）：他のスレッドが保持するリソースを強制的に奪えない",
      "循環待機（Circular Wait）：スレッド間でリソースの循環的な待ち合いが発生する",
    ],
    correctIndexes: [0, 1, 2, 3],
    explanation:
      "デッドロックの4条件（コフマン条件）はすべて正解です。これら4つの条件がすべて同時に成立するとデッドロックが発生します。デッドロックを防ぐには、いずれかの条件を崩します。最も一般的な対策は循環待機の防止で、全スレッドが同じ順序でロックを取得するようにします。",
  },
  {
    type: "multiple_choice",
    id: "22-mc-5",
    question:
      "Thread クラスのメソッドに関する説明として正しいものはどれですか？（すべて選択）",
    options: [
      "start() はスレッドを新しいスレッドで実行する",
      "run() を直接呼び出すと新しいスレッドが生成される",
      "sleep() は現在のスレッドを指定時間だけ一時停止する",
      "join() は指定したスレッドの終了を待機する",
    ],
    correctIndexes: [0, 2, 3],
    explanation:
      "start() はOSのネイティブスレッドを生成しrun()を実行します。run() を直接呼び出すと、現在のスレッドで通常のメソッドとして実行され、新しいスレッドは生成されません。sleep() はstaticメソッドで、現在のスレッドを指定ミリ秒だけ休止します。join() は対象スレッドの終了を待機します（InterruptedExceptionをスローする可能性があります）。",
  },
  {
    type: "fill_in_blank",
    id: "22-fb-1",
    description:
      "synchronizedブロックを使って、スレッドセーフなインクリメント操作を完成させてください。",
    code: `public class SafeCounter {
    private int count = 0;
    private final Object lock = new Object();

    public void increment() {
        ____(____) {
            count++;
        }
    }

    public int getCount() {
        synchronized (lock) {
            return count;
        }
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["synchronized"] },
      { id: "b2", acceptedAnswers: ["lock", "this.lock"] },
    ],
    explanation:
      "synchronizedブロックはロックオブジェクトを指定して排他制御を行います。ここでは専用のlockオブジェクトを使用しています。thisではなく専用のロックオブジェクトを使うことで、外部からthisのロックを取得されるリスクを防げます。increment()とgetCount()が同じlockで同期するため、データの一貫性が保証されます。",
  },
  {
    type: "fill_in_blank",
    id: "22-fb-2",
    description:
      "wait() と notify() を使った生産者-消費者パターンのコードを完成させてください。",
    code: `public class SharedQueue {
    private final Queue<Integer> queue = new LinkedList<>();
    private final int MAX_SIZE = 5;

    public synchronized void produce(int item) throws InterruptedException {
        while (queue.size() == MAX_SIZE) {
            ____();  // キューが満杯の間、待機
        }
        queue.add(item);
        ____();  // 消費者スレッドに通知
    }

    public synchronized int consume() throws InterruptedException {
        while (queue.isEmpty()) {
            wait();
        }
        int item = queue.poll();
        notifyAll();
        return item;
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["wait"] },
      { id: "b2", acceptedAnswers: ["notifyAll", "notify"] },
    ],
    explanation:
      "wait() は現在のスレッドをそのオブジェクトのモニターで待機させ、ロックを一時的に解放します。notifyAll() は同じオブジェクトで待機中の全スレッドを起こします。wait() は必ず while ループ内で使用すべきです（spurious wakeup対策）。notify() は1つのスレッドだけを起こすため、複数の待機スレッドがある場合は notifyAll() が安全です。",
  },
  {
    type: "fill_in_blank",
    id: "22-fb-3",
    description:
      "Runnableインターフェースをラムダ式で実装し、スレッドを起動するコードを完成させてください。",
    code: `Thread thread = new ____(() -> {
    for (int i = 0; i < 5; i++) {
        System.out.println(Thread.currentThread().____() + ": " + i);
        try {
            Thread.______(100);
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
    }
});
thread.start();`,
    blanks: [
      { id: "b1", acceptedAnswers: ["Thread"] },
      { id: "b2", acceptedAnswers: ["getName"] },
      { id: "b3", acceptedAnswers: ["sleep"] },
    ],
    explanation:
      "new Thread(Runnable) でスレッドを生成します。ラムダ式 () -> { ... } はRunnableの run() メソッドの実装です。Thread.currentThread().getName() で現在のスレッド名を取得します。Thread.sleep(100) は現在のスレッドを100ミリ秒休止させます。sleep() はstaticメソッドなので Thread クラスから直接呼び出します。",
  },
  {
    type: "code_writing",
    id: "22-cw-1",
    description:
      "3つのスレッドを使って、共有カウンターを各スレッドが1000回ずつインクリメントするプログラムを書いてください。synchronizedを使用してスレッドセーフにし、最終的なカウント値（3000）が正しく表示されることを保証してください。各スレッドの完了を join() で待機してください。",
    starterCode: `public class ThreadSafeCounter {
    // ここにコードを書いてください

}`,
    expectedOutput: "最終カウント: 3000",
    keywords: ["synchronized", "Thread", "start", "join", "increment"],
    sampleAnswer: `public class ThreadSafeCounter {
    private int count = 0;

    public synchronized void increment() {
        count++;
    }

    public synchronized int getCount() {
        return count;
    }

    public static void main(String[] args) throws InterruptedException {
        ThreadSafeCounter counter = new ThreadSafeCounter();

        Runnable task = () -> {
            for (int i = 0; i < 1000; i++) {
                counter.increment();
            }
        };

        Thread t1 = new Thread(task, "Thread-1");
        Thread t2 = new Thread(task, "Thread-2");
        Thread t3 = new Thread(task, "Thread-3");

        t1.start();
        t2.start();
        t3.start();

        t1.join();
        t2.join();
        t3.join();

        System.out.println("最終カウント: " + counter.getCount());
    }
}`,
    explanation:
      "synchronized修飾子をincrement()とgetCount()に付けることで、同時に1つのスレッドだけがこれらのメソッドを実行できます。これにより競合状態を防ぎ、count++がアトミックに実行されます。join()で各スレッドの完了を待機してから結果を表示します。synchronizedがないと、結果が3000未満になる可能性があります。",
  },
  {
    type: "code_writing",
    id: "22-cw-2",
    description:
      "デッドロックが発生するコードの例を書き、なぜデッドロックが発生するかをコメントで説明してください。2つのリソース（lockA, lockB）と2つのスレッドを使い、スレッド1はlockA→lockBの順、スレッド2はlockB→lockAの順でロックを取得するようにしてください。",
    starterCode: `public class DeadlockExample {
    // ここにコードを書いてください

}`,
    keywords: ["synchronized", "Thread", "lockA", "lockB", "deadlock"],
    sampleAnswer: `public class DeadlockExample {
    private static final Object lockA = new Object();
    private static final Object lockB = new Object();

    public static void main(String[] args) {
        // スレッド1: lockA → lockB の順でロックを取得
        Thread thread1 = new Thread(() -> {
            synchronized (lockA) {
                System.out.println("Thread-1: lockA を取得");
                try { Thread.sleep(100); } catch (InterruptedException e) {}
                // この時点でThread-2がlockBを保持している可能性がある
                synchronized (lockB) {
                    System.out.println("Thread-1: lockB を取得");
                }
            }
        }, "Thread-1");

        // スレッド2: lockB → lockA の順でロックを取得（逆順）
        Thread thread2 = new Thread(() -> {
            synchronized (lockB) {
                System.out.println("Thread-2: lockB を取得");
                try { Thread.sleep(100); } catch (InterruptedException e) {}
                // この時点でThread-1がlockAを保持している可能性がある
                synchronized (lockA) {
                    System.out.println("Thread-2: lockA を取得");
                }
            }
        }, "Thread-2");

        thread1.start();
        thread2.start();

        // デッドロックの原因:
        // Thread-1がlockAを保持しlockBを待機
        // Thread-2がlockBを保持しlockAを待機
        // → 循環待機が発生し、両スレッドが永久に待機する
        // 対策: 両スレッドで同じ順序（lockA→lockB）でロックを取得する
    }
}`,
    explanation:
      "このコードはデッドロックの典型的な例です。Thread-1がlockAを取得した後にsleep()で一時停止し、その間にThread-2がlockBを取得します。その後、Thread-1はlockBを取得しようとしますがThread-2が保持中で待機。Thread-2もlockAを取得しようとしますがThread-1が保持中で待機。これが循環待機（Circular Wait）であり、デッドロックの原因です。対策として、全スレッドで同じ順序（例：常にlockA→lockB）でロックを取得するようにします。",
  },
  // ===== 以下、追加問題（15問） =====
  {
    type: "multiple_choice",
    id: "22-mc-6",
    question:
      "スレッドの状態（Thread.State）について正しいものをすべて選びなさい。",
    options: [
      "NEW状態のスレッドはstart()が呼ばれる前の状態である",
      "RUNNABLE状態のスレッドは必ずCPUを使用して実行中である",
      "BLOCKED状態はsynchronizedのロック取得待ちの状態である",
      "WAITING状態はwait()やjoin()（タイムアウトなし）を呼んだ後の状態である",
    ],
    correctIndexes: [0, 2, 3],
    explanation:
      "Thread.Stateには6つの状態があります。NEWはスレッド生成後start()前の状態です。RUNNABLEは実行可能な状態ですが、OSのスケジューリングにより実際にCPUを使用しているとは限りません。BLOCKEDはsynchronizedブロック/メソッドのモニターロック取得待ちです。WAITINGはObject.wait()、Thread.join()、LockSupport.park()をタイムアウトなしで呼んだ状態です。他にTIMED_WAITING（タイムアウト付き待機）とTERMINATED（実行完了）があります。",
  },
  {
    type: "multiple_choice",
    id: "22-mc-7",
    question:
      "次のコードの実行結果として正しいものはどれですか？\n```java\nThread t = new Thread(() -> {\n    System.out.println(\"A\");\n});\nt.start();\nt.start();\n```",
    options: [
      "Aが2回表示される",
      "Aが1回表示され、その後IllegalThreadStateExceptionがスローされる",
      "Aが1回だけ表示される",
      "コンパイルエラーが発生する",
    ],
    correctIndexes: [1],
    explanation:
      "同じThreadインスタンスに対してstart()を2回呼び出すと、2回目の呼び出しでIllegalThreadStateExceptionがスローされます。Threadは一度しか起動できず、再利用はできません。同じ処理を再度実行したい場合は、新しいThreadインスタンスを作成する必要があります。これはスレッドのライフサイクル管理において重要なルールです。",
  },
  {
    type: "multiple_choice",
    id: "22-mc-8",
    question:
      "volatileキーワードについて正しい説明をすべて選びなさい。",
    options: [
      "volatile変数の読み書きはメインメモリに対して直接行われる",
      "volatile変数への書き込みは他のスレッドから即座に可視になる",
      "volatile変数への複合操作（例：count++）はアトミックである",
      "volatileはフィールドにのみ適用でき、ローカル変数には使えない",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "volatileキーワードはフィールドに適用し、その変数の読み書きがメインメモリに対して行われることを保証します。これによりスレッド間の可視性（visibility）の問題を解決します。しかし、volatile変数であってもcount++のような読み取り→加算→書き込みの複合操作はアトミックではありません。アトミック性が必要な場合はsynchronizedまたはAtomicIntegerを使います。volatileはローカル変数には適用できません。",
  },
  {
    type: "multiple_choice",
    id: "22-mc-9",
    question:
      "デーモンスレッドについて正しい説明をすべて選びなさい。",
    options: [
      "setDaemon(true)はstart()の前に呼び出す必要がある",
      "すべての非デーモンスレッドが終了すると、デーモンスレッドも自動的に終了する",
      "デーモンスレッドでfinallyブロックが必ず実行される保証がある",
      "ガベージコレクタはデーモンスレッドの一例である",
    ],
    correctIndexes: [0, 1, 3],
    explanation:
      "デーモンスレッドはバックグラウンドサービスを提供するスレッドです。setDaemon(true)はstart()の前に設定する必要があり、start()後に設定するとIllegalThreadStateExceptionがスローされます。JVMは最後の非デーモン（ユーザー）スレッドが終了すると、デーモンスレッドを強制的に終了してシャットダウンします。この際、finallyブロックの実行は保証されません。GCスレッドはデーモンスレッドの代表例です。",
  },
  {
    type: "multiple_choice",
    id: "22-mc-10",
    question:
      "スレッドの割り込み（interrupt）メカニズムについて正しいものをすべて選びなさい。",
    options: [
      "Thread.interrupt()はスレッドを即座に停止させる",
      "sleep()中にinterrupt()されるとInterruptedExceptionがスローされる",
      "InterruptedExceptionがスローされると割り込みフラグはクリアされる",
      "Thread.interrupted()は現在のスレッドの割り込みフラグを確認しクリアする",
    ],
    correctIndexes: [1, 2, 3],
    explanation:
      "interrupt()はスレッドの割り込みフラグを設定するだけで、即座にスレッドを停止させるわけではありません。sleep()、wait()、join()中にinterrupt()されるとInterruptedExceptionがスローされ、割り込みフラグはクリアされます。Thread.interrupted()はstaticメソッドで現在のスレッドのフラグを確認しクリアします。一方、isInterrupted()はインスタンスメソッドでフラグをクリアしません。",
  },
  {
    type: "multiple_choice",
    id: "22-mc-11",
    question:
      "次のコードのうち、スレッドセーフであるものをすべて選びなさい。",
    options: [
      "private final AtomicInteger count = new AtomicInteger(0); を使い count.incrementAndGet() で加算する",
      "private volatile int count = 0; を使い count++ で加算する",
      "private int count = 0; を使い synchronized メソッド内で count++ する",
      "private final int count = 0; を不変フィールドとして使用する",
    ],
    correctIndexes: [0, 2, 3],
    explanation:
      "AtomicInteger.incrementAndGet()はCAS（Compare-And-Swap）操作でアトミックに加算するためスレッドセーフです。volatile int に対する count++ は、読み取り・加算・書き込みの3段階のため非アトミックでスレッドセーフではありません。synchronizedメソッド内でのcount++は排他制御により安全です。final int は不変（immutable）なのでそもそも変更されず、常にスレッドセーフです。",
  },
  {
    type: "multiple_choice",
    id: "22-mc-12",
    question:
      "wait()メソッドの使用に関する制約として正しいものをすべて選びなさい。",
    options: [
      "wait()はsynchronizedブロック/メソッド内でのみ呼び出せる",
      "wait()はロックを保持しない状態でも呼び出せる",
      "wait()を呼び出すとそのオブジェクトのモニターロックが解放される",
      "wait()はif文ではなくwhileループ内で使用すべきである",
    ],
    correctIndexes: [0, 2, 3],
    explanation:
      "wait()はそのオブジェクトのモニターロックを保持している状態（synchronized内）でのみ呼び出せます。ロックを持たずに呼び出すとIllegalMonitorStateExceptionがスローされます。wait()を呼び出すとモニターロックが解放され、他のスレッドがsynchronizedブロックに入れるようになります。spurious wakeup（偽の起床）の可能性があるため、wait()はif文ではなくwhileループの中で条件をチェックしながら使うべきです。",
  },
  {
    type: "multiple_choice",
    id: "22-mc-13",
    question:
      "次のコードの問題点はどれですか？\n```java\npublic class MyThread extends Thread {\n    private boolean running = true;\n    \n    public void run() {\n        while (running) {\n            // 処理\n        }\n    }\n    \n    public void stopThread() {\n        running = false;\n    }\n}\n```",
    options: [
      "runningフィールドがvolatileでないため、別スレッドからの変更が見えない可能性がある",
      "stopThread()がsynchronizedでないためコンパイルエラーになる",
      "Thread.stop()を使うべきである",
      "問題はない。このコードは正しい",
    ],
    correctIndexes: [0],
    explanation:
      "runningフィールドにvolatileキーワードが付いていないため、JVMのメモリモデルにより、別スレッドからstopThread()でfalseに設定してもrun()内のwhileループが変更を検知しない可能性があります。CPUキャッシュに古い値が残り、永久にループが続くことがあります。private volatile boolean running = true; とするか、synchronizedでアクセスを同期する必要があります。Thread.stop()は非推奨であり使用すべきではありません。",
  },
  {
    type: "fill_in_blank",
    id: "22-fb-4",
    description:
      "AtomicIntegerを使用してスレッドセーフなカウンターを完成させてください。",
    code: `import java.util.concurrent.atomic.AtomicInteger;

public class AtomicCounter {
    private final AtomicInteger count = new ______();

    public void increment() {
        count.______();
    }

    public int getCount() {
        return count.______();
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["AtomicInteger"] },
      { id: "b2", acceptedAnswers: ["incrementAndGet", "getAndIncrement"] },
      { id: "b3", acceptedAnswers: ["get"] },
    ],
    explanation:
      "AtomicIntegerはCAS（Compare-And-Swap）操作に基づくアトミックな整数型です。incrementAndGet()は値を1増やして新しい値を返し、getAndIncrement()は現在の値を返してから1増やします。どちらもアトミック操作であり、synchronizedなしでスレッドセーフです。get()は現在の値をアトミックに読み取ります。synchronizedよりもロックフリーでパフォーマンスが良い場合があります。",
  },
  {
    type: "fill_in_blank",
    id: "22-fb-5",
    description:
      "Thread.join()を使って、スレッドの完了をタイムアウト付きで待機するコードを完成させてください。",
    code: `Thread worker = new Thread(() -> {
    try {
        Thread.sleep(5000); // 重い処理
    } catch (______Exception e) {
        System.out.println("割り込まれました");
    }
});
worker.______();
worker.______(2000); // 最大2秒待つ
if (worker.______()) {
    System.out.println("スレッドはまだ実行中です");
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["Interrupted"] },
      { id: "b2", acceptedAnswers: ["start"] },
      { id: "b3", acceptedAnswers: ["join"] },
      { id: "b4", acceptedAnswers: ["isAlive"] },
    ],
    explanation:
      "Thread.join(long millis)はタイムアウト付きで対象スレッドの終了を待機します。ここでは2000ミリ秒（2秒）待機します。指定時間内にスレッドが終了しなかった場合、join()から戻りますがスレッドは実行を続けます。isAlive()でスレッドがまだ実行中かどうかを確認できます。sleep()やjoin()はInterruptedExceptionをスローする可能性があります。",
  },
  {
    type: "fill_in_blank",
    id: "22-fb-6",
    description:
      "スレッドの優先度を設定し、デーモンスレッドとして構成するコードを完成させてください。",
    code: `Thread thread = new Thread(() -> {
    while (!Thread.currentThread().______()) {
        // バックグラウンド処理
    }
});
thread.______(true);     // デーモンスレッドに設定
thread.______(Thread.MIN_PRIORITY);  // 最低優先度に設定
thread.______("BackgroundWorker");    // スレッド名を設定
thread.start();`,
    blanks: [
      { id: "b1", acceptedAnswers: ["isInterrupted"] },
      { id: "b2", acceptedAnswers: ["setDaemon"] },
      { id: "b3", acceptedAnswers: ["setPriority"] },
      { id: "b4", acceptedAnswers: ["setName"] },
    ],
    explanation:
      "isInterrupted()はスレッドの割り込みフラグを確認します（フラグはクリアしません）。setDaemon(true)でデーモンスレッドに設定します（start()の前に呼ぶ必要あり）。setPriority()で優先度を設定します（1〜10、Thread.MIN_PRIORITY=1, Thread.NORM_PRIORITY=5, Thread.MAX_PRIORITY=10）。setName()でスレッド名を設定できます。ただし優先度はOSのスケジューラへのヒントであり、保証されるものではありません。",
  },
  {
    type: "fill_in_blank",
    id: "22-fb-7",
    description:
      "ThreadLocalを使ってスレッドごとに独立した値を保持するコードを完成させてください。",
    code: `public class UserContext {
    private static final ______<String> currentUser = new ______<>();

    public static void setUser(String user) {
        currentUser.______(user);
    }

    public static String getUser() {
        return currentUser.______();
    }

    public static void clear() {
        currentUser.______();
    }
}`,
    blanks: [
      { id: "b1", acceptedAnswers: ["ThreadLocal"] },
      { id: "b2", acceptedAnswers: ["ThreadLocal"] },
      { id: "b3", acceptedAnswers: ["set"] },
      { id: "b4", acceptedAnswers: ["get"] },
      { id: "b5", acceptedAnswers: ["remove"] },
    ],
    explanation:
      "ThreadLocalはスレッドごとに独立した値のコピーを保持するクラスです。各スレッドが独自の値を持つため、同期は不要です。set()で値を設定し、get()で取得します。重要なのはremove()でスレッドの値をクリアすることです。特にスレッドプールを使用する場合、remove()を呼ばないとメモリリークや前のリクエストのデータが残る問題が発生します。",
  },
  {
    type: "code_writing",
    id: "22-cw-3",
    description:
      "ReentrantLockとConditionを使って、生産者-消費者パターンを実装してください。バッファサイズは3とし、生産者がバッファ満杯時に待機し、消費者がバッファ空時に待機するようにしてください。synchronizedとwait/notifyの代わりに、Lock/Conditionを使用すること。",
    starterCode: `import java.util.*;
import java.util.concurrent.locks.*;

public class ProducerConsumerWithLock {
    // ここにコードを書いてください

}`,
    keywords: ["ReentrantLock", "Condition", "await", "signal", "lock", "unlock"],
    sampleAnswer: `import java.util.*;
import java.util.concurrent.locks.*;

public class ProducerConsumerWithLock {
    private final Queue<Integer> buffer = new LinkedList<>();
    private final int MAX_SIZE = 3;
    private final Lock lock = new ReentrantLock();
    private final Condition notFull = lock.newCondition();
    private final Condition notEmpty = lock.newCondition();

    public void produce(int item) throws InterruptedException {
        lock.lock();
        try {
            while (buffer.size() == MAX_SIZE) {
                notFull.await();
            }
            buffer.add(item);
            System.out.println("生産: " + item + " バッファサイズ: " + buffer.size());
            notEmpty.signal();
        } finally {
            lock.unlock();
        }
    }

    public int consume() throws InterruptedException {
        lock.lock();
        try {
            while (buffer.isEmpty()) {
                notEmpty.await();
            }
            int item = buffer.poll();
            System.out.println("消費: " + item + " バッファサイズ: " + buffer.size());
            notFull.signal();
            return item;
        } finally {
            lock.unlock();
        }
    }

    public static void main(String[] args) {
        ProducerConsumerWithLock pc = new ProducerConsumerWithLock();

        Thread producer = new Thread(() -> {
            for (int i = 1; i <= 5; i++) {
                try { pc.produce(i); } catch (InterruptedException e) { break; }
            }
        });

        Thread consumer = new Thread(() -> {
            for (int i = 0; i < 5; i++) {
                try { pc.consume(); } catch (InterruptedException e) { break; }
            }
        });

        producer.start();
        consumer.start();
    }
}`,
    explanation:
      "ReentrantLockはsynchronizedの代替で、より柔軟な排他制御を提供します。Conditionオブジェクトはwait/notifyの代替で、1つのロックに対して複数の待機条件を作成できます。notFull条件は「バッファが満杯でない」、notEmpty条件は「バッファが空でない」を表します。lock()とunlock()は必ずtry-finallyで囲み、例外発生時にもロックが確実に解放されるようにします。synchronized/wait/notifyと比べ、条件を分離できるため効率的です。",
  },
  {
    type: "code_writing",
    id: "22-cw-4",
    description:
      "CountDownLatchを使って、3つのワーカースレッドがすべて準備完了するまでメインスレッドが待機し、その後全スレッドが同時に処理を開始するプログラムを書いてください。各ワーカーは準備処理（Thread.sleep()でシミュレーション）を行った後にcountDown()を呼びます。",
    starterCode: `import java.util.concurrent.CountDownLatch;

public class LatchExample {
    public static void main(String[] args) throws InterruptedException {
        // ここにコードを書いてください

    }
}`,
    expectedOutput: "Worker-1 準備完了\nWorker-2 準備完了\nWorker-3 準備完了\n全ワーカー準備完了。処理を開始します。",
    keywords: ["CountDownLatch", "countDown", "await", "Thread"],
    sampleAnswer: `import java.util.concurrent.CountDownLatch;

public class LatchExample {
    public static void main(String[] args) throws InterruptedException {
        CountDownLatch latch = new CountDownLatch(3);

        for (int i = 1; i <= 3; i++) {
            final int id = i;
            new Thread(() -> {
                try {
                    Thread.sleep((long)(Math.random() * 1000));
                    System.out.println("Worker-" + id + " 準備完了");
                    latch.countDown();
                } catch (InterruptedException e) {
                    Thread.currentThread().interrupt();
                }
            }, "Worker-" + i).start();
        }

        latch.await();
        System.out.println("全ワーカー準備完了。処理を開始します。");
    }
}`,
    explanation:
      "CountDownLatchはカウントが0になるまでスレッドを待機させる同期プリミティブです。コンストラクタで初期カウント（ここでは3）を設定します。各ワーカースレッドが準備完了後にcountDown()を呼んでカウントを1減らします。メインスレッドはawait()でカウントが0になるまでブロックされます。CyclicBarrierとは異なり、CountDownLatchは一度きりの使い切りで、リセットできません。",
  },
  {
    type: "code_writing",
    id: "22-cw-5",
    description:
      "ReadWriteLockを使って、複数のリーダースレッドとライタースレッドが共有データにアクセスするプログラムを書いてください。リーダーは同時読み取り可能、ライターは排他的にアクセスするようにしてください。共有データはMap<String, String>とします。",
    starterCode: `import java.util.*;
import java.util.concurrent.locks.*;

public class SharedCache {
    // ここにコードを書いてください

}`,
    keywords: ["ReentrantReadWriteLock", "readLock", "writeLock", "lock", "unlock"],
    sampleAnswer: `import java.util.*;
import java.util.concurrent.locks.*;

public class SharedCache {
    private final Map<String, String> cache = new HashMap<>();
    private final ReadWriteLock rwLock = new ReentrantReadWriteLock();
    private final Lock readLock = rwLock.readLock();
    private final Lock writeLock = rwLock.writeLock();

    public String get(String key) {
        readLock.lock();
        try {
            System.out.println(Thread.currentThread().getName() + " 読み取り中: " + key);
            return cache.get(key);
        } finally {
            readLock.unlock();
        }
    }

    public void put(String key, String value) {
        writeLock.lock();
        try {
            System.out.println(Thread.currentThread().getName() + " 書き込み中: " + key + "=" + value);
            cache.put(key, value);
        } finally {
            writeLock.unlock();
        }
    }

    public static void main(String[] args) throws InterruptedException {
        SharedCache cache = new SharedCache();
        cache.put("key1", "value1");

        // 3つのリーダースレッド
        for (int i = 1; i <= 3; i++) {
            new Thread(() -> {
                System.out.println("読み取り結果: " + cache.get("key1"));
            }, "Reader-" + i).start();
        }

        // 1つのライタースレッド
        new Thread(() -> {
            cache.put("key1", "newValue");
        }, "Writer-1").start();

        Thread.sleep(1000);
    }
}`,
    explanation:
      "ReentrantReadWriteLockは読み取りロックと書き込みロックを分離することで、読み取りが多い場合のパフォーマンスを向上させます。読み取りロック（readLock）は複数のスレッドが同時に取得可能ですが、書き込みロック（writeLock）は排他的で、他のリーダー/ライターをすべてブロックします。ライターがいない限りリーダーは並行して動作できるため、読み取り操作が多いキャッシュのようなシナリオに最適です。",
  },
];
