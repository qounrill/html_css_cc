/* ==========================================================================
   Data Konten Materi — Bersumber Langsung dari materi-6-bahasa-pemrograman.md
   ========================================================================== */

window.MATERI_CONTENT = {
  languages: [
    {
      id: "cpp",
      letter: "A",
      name: "C++",
      shortBadge: "C++",
      pos: 1,
      swatchColor: "#3a2636",
      roleSummary: "Performa & Sistem",
      shortPreview: '#include <iostream>\ncout << "Halo, Dunia!";',
      definition:
        "C++ adalah bahasa pemrograman yang dikembangkan dari bahasa C. C++ mendukung pemrograman prosedural dan berorientasi objek. Bahasa ini banyak digunakan untuk membuat program yang membutuhkan kinerja dan pengelolaan sumber daya yang baik.",
      characteristics: [
        "Memiliki kinerja yang cepat.",
        "Mendukung konsep pemrograman berorientasi objek.",
        "Memiliki tipe data dan struktur program yang cukup ketat.",
        "Dapat digunakan untuk mengelola memori secara lebih langsung.",
      ],
      uses: [
        "Pengembangan game dan game engine.",
        "Perangkat lunak desktop.",
        "Sistem operasi dan perangkat lunak sistem.",
        "Aplikasi yang membutuhkan performa tinggi.",
      ],
      codeLang: "cpp",
      code: `#include <iostream>
using namespace std;

int main() {
    cout << "Halo, Dunia!";
    return 0;
}`,
      pros: "Cepat, fleksibel, dan dapat digunakan untuk berbagai kebutuhan pengembangan perangkat lunak.",
      cons: "Sintaks dan pengelolaan memorinya relatif lebih sulit bagi pemula dibandingkan beberapa bahasa lain.",
      comparisonUsage: "Game, aplikasi performa tinggi, perangkat lunak sistem",
      comparisonTech: "Unreal Engine, Qt",
    },
    {
      id: "python",
      letter: "B",
      name: "Python",
      shortBadge: "PY",
      pos: 2,
      swatchColor: "#1f2730",
      roleSummary: "Data, AI & Otomatisasi",
      shortPreview: 'nama = "budi"\nprint("Halo,", nama)',
      definition:
        "Python adalah bahasa pemrograman tingkat tinggi yang dikenal memiliki sintaks sederhana dan mudah dibaca. Python sering digunakan oleh pemula karena penulisannya relatif mudah dipahami.",
      characteristics: [
        "Sintaks sederhana dan mudah dibaca.",
        "Tidak perlu mendeklarasikan tipe data variabel secara eksplisit dalam penggunaan umum.",
        "Memiliki banyak pustaka (library).",
        "Dapat digunakan pada berbagai sistem operasi.",
      ],
      uses: [
        "Analisis data dan kecerdasan buatan.",
        "Otomatisasi pekerjaan.",
        "Pengembangan website bagian server.",
        "Pembuatan aplikasi dan prototipe.",
      ],
      codeLang: "python",
      code: `nama = "budi"
print("Halo,", nama)`,
      pros: "Mudah dipelajari, memiliki banyak pustaka, dan cocok untuk berbagai bidang.",
      cons: "Pada sejumlah kebutuhan komputasi, kinerjanya dapat lebih lambat dibandingkan bahasa yang dikompilasi seperti C++.",
      comparisonUsage: "Data, AI, otomatisasi, backend",
      comparisonTech: "Django, Flask, pandas",
    },
    {
      id: "java",
      letter: "C",
      name: "Java",
      shortBadge: "JVM",
      pos: 3,
      swatchColor: "#586c76",
      roleSummary: "Backend & Perusahaan",
      shortPreview: 'System.out.println(\n  "Halo, Dunia!"\n);',
      definition:
        "Java adalah bahasa pemrograman berorientasi objek yang dirancang agar program dapat dijalankan pada berbagai sistem yang memiliki Java Virtual Machine (JVM).",
      characteristics: [
        "Berorientasi objek.",
        "Memiliki sistem tipe data yang kuat.",
        "Program Java umumnya dijalankan melalui JVM.",
        "Banyak digunakan dalam lingkungan perusahaan.",
      ],
      uses: [
        "Aplikasi backend.",
        "Sistem informasi perusahaan.",
        "Aplikasi Android, terutama pada pengembangan Android yang sudah ada.",
        "Aplikasi desktop dan layanan server.",
      ],
      codeLang: "java",
      code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Halo, Dunia!");
    }
}`,
      pros: "Portabel melalui JVM, memiliki ekosistem yang luas, dan cocok untuk aplikasi berskala besar.",
      cons: "Penulisannya cenderung lebih panjang dibandingkan Python untuk program sederhana.",
      comparisonUsage: "Backend, sistem perusahaan, aplikasi Android",
      comparisonTech: "Spring, JVM",
    },
    {
      id: "javascript",
      letter: "D",
      name: "JavaScript",
      shortBadge: "JS",
      pos: 4,
      swatchColor: "#9c667c",
      roleSummary: "Web Interaktif",
      shortPreview: 'let nama = "budi";\nconsole.log("Halo, " + nama);',
      definition:
        "JavaScript adalah bahasa pemrograman yang banyak digunakan untuk membuat halaman website menjadi interaktif. JavaScript dapat berjalan di browser dan juga di server menggunakan lingkungan seperti Node.js.",
      characteristics: [
        "Menjadi bagian penting dalam pengembangan web.",
        "Dapat dijalankan langsung oleh browser.",
        "Mendukung pemrograman berbasis event.",
        "Dapat digunakan pada sisi frontend maupun backend.",
      ],
      uses: [
        "Membuat menu, tombol, dan animasi interaktif pada website.",
        "Mengambil dan menampilkan data dari server.",
        "Membuat aplikasi web.",
        "Mengembangkan backend menggunakan Node.js.",
      ],
      codeLang: "javascript",
      code: `let nama = "budi";
console.log("Halo, " + nama);`,
      pros: "Didukung oleh hampir semua browser modern dan dapat digunakan untuk frontend maupun backend.",
      cons: "Perilaku bahasa dan ekosistemnya cukup luas sehingga pemula perlu memahami konsep-konsepnya secara bertahap.",
      comparisonUsage: "Website interaktif, frontend, backend",
      comparisonTech: "React, Node.js",
    },
    {
      id: "php",
      letter: "E",
      name: "PHP",
      shortBadge: "PHP",
      pos: 5,
      swatchColor: "#756074",
      roleSummary: "Web Dinamis & Server",
      shortPreview: '$nama = "budi";\necho "Halo, " . $nama;',
      definition:
        "PHP adalah bahasa pemrograman yang umum digunakan untuk pengembangan web, terutama pada bagian server (backend). PHP dapat memproses data dari pengguna dan berinteraksi dengan basis data.",
      characteristics: [
        "Banyak digunakan untuk pengembangan website dinamis.",
        "Kode PHP umumnya diproses di server.",
        "Dapat terhubung dengan berbagai sistem basis data.",
        "Memiliki banyak framework, seperti Laravel.",
      ],
      uses: [
        "Membuat sistem login dan registrasi.",
        "Mengembangkan sistem informasi.",
        "Membuat website dinamis.",
        "Mengelola data dari formulir dan basis data.",
      ],
      codeLang: "php",
      code: `<?php
$nama = "budi";
echo "Halo, " . $nama;
?>`,
      pros: "Banyak digunakan untuk website, relatif mudah untuk memulai pengembangan web, dan memiliki ekosistem yang matang.",
      cons: "Penggunaan PHP yang tidak terstruktur dapat membuat kode sulit dirawat, sehingga diperlukan kebiasaan penulisan kode yang baik.",
      comparisonUsage: "Website dinamis dan backend",
      comparisonTech: "Laravel, WordPress",
    },
    {
      id: "csharp",
      letter: "F",
      name: "C#",
      shortBadge: "C#",
      pos: 6,
      swatchColor: "#7d5140",
      roleSummary: "Desktop, Web & Game",
      shortPreview: 'string nama = "budi";\nConsole.WriteLine("Halo, " + nama);',
      definition:
        "C# (dibaca: C Sharp) adalah bahasa pemrograman yang dikembangkan oleh Microsoft dan menjadi bagian dari ekosistem .NET. C# mendukung pemrograman berorientasi objek dan banyak digunakan untuk membuat aplikasi.",
      characteristics: [
        "Mendukung pemrograman berorientasi objek.",
        "Memiliki sistem tipe data yang kuat.",
        "Terintegrasi dengan platform .NET.",
        "Dapat digunakan untuk berbagai jenis aplikasi.",
      ],
      uses: [
        "Membuat aplikasi desktop.",
        "Mengembangkan aplikasi web menggunakan ASP.NET Core.",
        "Membuat game menggunakan Unity.",
        "Mengembangkan layanan dan aplikasi backend.",
      ],
      codeLang: "csharp",
      code: `using System;

class Program {
    static void Main() {
        string nama = "budi";
        Console.WriteLine("Halo, " + nama);
    }
}`,
      pros: "Memiliki fitur bahasa yang lengkap, dukungan alat pengembangan yang baik, dan dapat digunakan untuk banyak jenis aplikasi.",
      cons: "Pemula perlu memahami konsep .NET dan ekosistemnya agar dapat menggunakannya secara maksimal.",
      comparisonUsage: "Aplikasi desktop, web, dan game",
      comparisonTech: ".NET, ASP.NET Core, Unity",
    },
  ],

  recommendations: [
    {
      goal: "Ingin belajar dasar pemrograman",
      recommendation: "Python atau C++",
      targetIds: ["python", "cpp"],
    },
    {
      goal: "Ingin membuat website interaktif",
      recommendation: "JavaScript",
      targetIds: ["javascript"],
    },
    {
      goal: "Ingin membuat backend website",
      recommendation: "PHP, Java, JavaScript, atau C#",
      targetIds: ["php", "java", "javascript", "csharp"],
    },
    {
      goal: "Ingin mengembangkan aplikasi perusahaan",
      recommendation: "Java atau C#",
      targetIds: ["java", "csharp"],
    },
    {
      goal: "Ingin membuat game",
      recommendation: "C++ atau C#",
      targetIds: ["cpp", "csharp"],
    },
    {
      goal: "Ingin mempelajari analisis data dan kecerdasan buatan",
      recommendation: "Python",
      targetIds: ["python"],
    },
  ],

  glossary: [
    {
      term: "Sintaks",
      definition: "Aturan penulisan kode dalam bahasa pemrograman.",
    },
    {
      term: "Variabel",
      definition: "Tempat untuk menyimpan nilai atau data.",
    },
    {
      term: "Tipe data",
      definition:
        "Jenis nilai yang dapat digunakan, seperti angka, teks, dan nilai benar atau salah.",
    },
    {
      term: "Compiler",
      definition:
        "Program yang menerjemahkan kode sumber menjadi bentuk yang dapat dijalankan atau diproses lebih lanjut.",
    },
    {
      term: "Interpreter",
      definition: "Program yang menjalankan kode melalui proses interpretasi.",
    },
    {
      term: "Library",
      definition: "Kumpulan kode siap pakai untuk membantu tugas tertentu.",
    },
    {
      term: "Framework",
      definition:
        "Kerangka kerja yang menyediakan struktur dan alat untuk membangun aplikasi.",
    },
    {
      term: "Frontend",
      definition: "Bagian aplikasi yang berinteraksi langsung dengan pengguna.",
    },
    {
      term: "Backend",
      definition: "Bagian aplikasi yang menangani proses di sisi server.",
    },
    {
      term: "Database",
      definition: "Tempat untuk menyimpan dan mengelola data.",
    },
  ],
};
