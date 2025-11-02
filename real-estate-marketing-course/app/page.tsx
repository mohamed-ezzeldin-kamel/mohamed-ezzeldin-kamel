import Link from "next/link";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                كورس التسويق الرقمي الاحترافي
                <br />
                <span className="text-yellow-300">للعقارات</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
                تعلم أحدث استراتيجيات التسويق الرقمي لزيادة مبيعاتك العقارية وبناء
                علامتك التجارية في السوق
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/register"
                  className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-full text-lg font-bold hover:bg-yellow-300 transition-all transform hover:scale-105"
                >
                  سجل الآن واحصل على خصم 30%
                </Link>
                <Link
                  href="/course"
                  className="bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all"
                >
                  استكشف المحتوى
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
              لماذا هذا الكورس؟
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">🎯</div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  محتوى متخصص
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  محتوى مصمم خصيصاً لمجال العقارات مع أمثلة عملية وحالات دراسية
                  واقعية من السوق المصري والعربي
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">💼</div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  خبرة عملية
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  تعلم من خبير متخصص في التسويق الرقمي مع سنوات من الخبرة في
                  تسويق المشاريع العقارية
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-4">🚀</div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">
                  نتائج سريعة
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  استراتيجيات قابلة للتطبيق فوراً لتحقيق نتائج ملموسة في زيادة
                  المبيعات وجذب العملاء
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Course Overview */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
              ماذا ستتعلم؟
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "أساسيات التسويق الرقمي للعقارات",
                "استراتيجيات السوشيال ميديا الفعالة",
                "إعلانات فيسبوك وإنستجرام المتقدمة",
                "تحسين محركات البحث SEO للعقارات",
                "التسويق بالمحتوى وكتابة الإعلانات",
                "إدارة الحملات الإعلانية وتحليل النتائج",
                "بناء العلامة التجارية الشخصية",
                "استراتيجيات التسويق عبر واتساب",
                "التصوير والتصميم للعقارات",
                "أدوات وتطبيقات التسويق الرقمي",
                "إدارة علاقات العملاء CRM",
                "قياس الأداء وتحليل البيانات",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <span className="text-2xl">✓</span>
                  <span className="text-lg text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              الاستثمار في مستقبلك
            </h2>
            <div className="max-w-md mx-auto bg-white text-gray-800 rounded-2xl shadow-2xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 text-center">
                <h3 className="text-3xl font-bold mb-2">الباقة الشاملة</h3>
                <p className="text-blue-100">كل ما تحتاجه للنجاح</p>
              </div>
              <div className="p-8">
                <div className="text-center mb-6">
                  <div className="text-gray-400 line-through text-2xl mb-2">
                    3000 جنيه
                  </div>
                  <div className="text-5xl font-bold text-blue-600 mb-2">
                    2100 جنيه
                  </div>
                  <div className="text-green-600 font-bold text-xl">
                    وفر 900 جنيه - خصم 30%
                  </div>
                </div>
                <ul className="space-y-4 mb-8">
                  {[
                    "12 وحدة تعليمية شاملة",
                    "أكثر من 50 فيديو تعليمي",
                    "ملفات وموارد قابلة للتحميل",
                    "شهادة إتمام معتمدة",
                    "دعم فني مباشر",
                    "تحديثات مجانية مدى الحياة",
                    "مجموعة خاصة للمتدربين",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <span className="text-green-500 text-xl">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className="block w-full bg-blue-600 text-white text-center py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-colors"
                >
                  ابدأ رحلتك الآن
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
              آراء المتدربين
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "أحمد محمود",
                  role: "مسوق عقاري",
                  text: "الكورس غير حياتي المهنية بالكامل. زادت مبيعاتي بنسبة 150% في أول 3 شهور",
                },
                {
                  name: "سارة علي",
                  role: "صاحبة شركة عقارات",
                  text: "محتوى احترافي جداً ومفيد. تعلمت استراتيجيات جديدة ساعدتني في بناء علامتي التجارية",
                },
                {
                  name: "محمد حسن",
                  role: "وسيط عقاري",
                  text: "أفضل استثمار قمت به. الآن أستطيع إدارة حملاتي الإعلانية بنفسي بكفاءة عالية",
                },
              ].map((testimonial, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="text-yellow-400 text-2xl mb-4">★★★★★</div>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="border-t pt-4">
                    <p className="font-bold text-gray-800">{testimonial.name}</p>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-blue-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              جاهز لتطوير مهاراتك؟
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              انضم الآن لآلاف المسوقين العقاريين الناجحين
            </p>
            <Link
              href="/register"
              className="inline-block bg-yellow-400 text-blue-900 px-12 py-4 rounded-full text-xl font-bold hover:bg-yellow-300 transition-all transform hover:scale-105"
            >
              سجل الآن
            </Link>
            <p className="mt-6 text-blue-100">
              💬 لديك استفسار؟{" "}
              <a
                href="https://wa.me/201012458481"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white"
              >
                تواصل معنا عبر واتساب
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
