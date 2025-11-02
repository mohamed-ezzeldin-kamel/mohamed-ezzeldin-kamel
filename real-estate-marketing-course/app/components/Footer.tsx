import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-blue-400">
              أكاديمية التسويق العقاري
            </h3>
            <p className="text-gray-400 leading-relaxed">
              منصة تعليمية متخصصة في تقديم كورسات احترافية في مجال التسويق الرقمي
              للعقارات
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-blue-400">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link
                  href="/course"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  محتوى الكورس
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  عن المدرب
                </Link>
              </li>
              <li>
                <Link
                  href="/register"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  التسجيل
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-blue-400">تواصل معنا</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">
                <span>📱</span>
                <a
                  href="https://wa.me/201012458481"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  01012458481
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <span>info@realestate-marketing.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>
            © {new Date().getFullYear()} أكاديمية التسويق العقاري - جميع الحقوق
            محفوظة
          </p>
          <p className="mt-2 text-sm">
            تم التطوير بواسطة محمد عز الدين كامل
          </p>
        </div>
      </div>
    </footer>
  );
}
