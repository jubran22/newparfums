import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ChevronDown, Leaf, FlaskConical, Globe, Award, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/store';
import { useQuery } from 'react-query';
import { productsAPI } from '@/services/api';
import { formatPrice } from '@/utils';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
};

const HomePage = () => {
  const { language, currency } = useAppStore();
  const isRTL = language === 'ar';

  const { data: featuredProducts } = useQuery('featuredProducts', () => 
    productsAPI.getAll({ isFeatured: 'true', limit: '4' })
  );

  const t = {
    en: {
      heroBadge: 'Premium Quality Since 1995',
      heroTitle: 'The Art of Pure Fragrance',
      heroDesc: 'NEW PARFUMS specializes in premium essential oils and luxury perfume manufacturing. Located in the heart of fragrance innovation, we craft compositions that define elegance.',
      heroCta1: 'Explore Products',
      heroCta2: 'Learn More',
      stats: {
        years: 'Years Experience',
        oils: 'Essential Oils',
        clients: 'Happy Clients',
        natural: 'Natural Sources'
      },
      about: {
        label: 'Our Heritage',
        title: 'A Legacy of Pure Essence',
        text1: 'NEW PARFUMS stands at the forefront of essential oil innovation. With over three decades of expertise, we source the finest raw materials from around the globe to create compositions that captivate the senses.',
        text2: 'Our state-of-the-art laboratory combines traditional distillation methods with cutting-edge technology, ensuring every drop meets the highest standards of purity and potency.',
        feat1: '100% Organic',
        feat2: 'Lab Certified',
        feat3: 'Global Shipping',
        feat4: 'Award Winning'
      },
      services: {
        label: 'Our Expertise',
        title: 'Our Olfactory Creations',
        desc: 'From luxury perfumes to therapeutic essential oils, we craft experiences that transform spaces and elevate moments.',
        fine: { title: 'Fine Fragrance', desc: 'Luxury perfumes crafted with rare botanical extracts and premium essences.' },
        essential: { title: 'Essential Oils', desc: 'Pure therapeutic-grade essential oils for aromatherapy and wellness.' },
        home: { title: 'Home Fragrances', desc: 'Create ambiance with our exquisite diffusers and room sprays.' },
        bulk: { title: 'Bulk Orders', desc: 'Wholesale essential oils and fragrances for businesses and manufacturers.' }
      },
      products: {
        label: 'Featured Collection',
        title: 'Premium Essential Oils',
        desc: 'Discover our curated selection of the world's finest essential oils, sourced from sustainable farms and distilled to perfection.',
        viewProduct: 'View Product'
      },
      custom: {
        label: 'Bespoke Creation',
        title: 'Custom Fragrance Designs',
        text1: 'Create your signature scent with our bespoke fragrance design service. Our master perfumers work closely with you to develop unique compositions tailored to your brand identity.',
        text2: 'From concept to final product, we guide you through every step of the creative process, ensuring your fragrance becomes an unforgettable signature.',
        feat1: 'Custom Blending',
        feat2: 'Brand Exclusive',
        feat3: 'Custom Packaging',
        feat4: 'Market Analysis',
        btn: 'Start Your Project'
      },
      news: {
        label: 'Latest Updates',
        title: 'News & Insights',
        readMore: 'Read More'
      },
      career: {
        label: 'Join Our Team',
        title: 'Career Opportunities',
        text: 'We are always seeking passionate individuals who share our dedication to the art of fragrance. Join our team of master perfumers, chemists, and innovators.',
        btn: 'View Open Positions'
      }
    },
    ar: {
      heroBadge: 'جودة متميزة منذ 1995',
      heroTitle: 'فن العطر النقي',
      heroDesc: 'تتخصص NEW PARFUMS في الزيوت العطرية الفاخرة وتصنيع العطور الفاخرة. تقع في قلب عالم الابتكار العطري، نصنع تركيبات تعرف الأناقة.',
      heroCta1: 'استكشف المنتجات',
      heroCta2: 'اعرف المزيد',
      stats: {
        years: 'سنوات الخبرة',
        oils: 'زيوت عطرية',
        clients: 'عميل سعيد',
        natural: 'مصادر طبيعية'
      },
      about: {
        label: 'إرثنا',
        title: 'إرث من الجوهر النقي',
        text1: 'تقف NEW PARFUMS في طليعة الابتكار في الزيوت العطرية. مع أكثر من ثلاثة عقود من الخبرة، نحصل على أجود المواد الخام من جميع أنحاء العالم لإنشاء تركيبات تأسر الحواس.',
        text2: 'يجمع مختبرنا المتطور بين طرق التقطير التقليدية والتكنولوجيا المتقدمة، مما يضمن أن كل قطرة تلبي أعلى معايير النقاء والفعالية.',
        feat1: '100% عضوي',
        feat2: 'معتمد مختبرياً',
        feat3: 'شحن عالمي',
        feat4: 'حائز على جوائز'
      },
      services: {
        label: 'خبراتنا',
        title: 'إبداعاتنا العطرية',
        desc: 'من العطور الفاخرة إلى الزيوت العطرية العلاجية، نصنع تجارب تحول المساحات وترقي اللحظات.',
        fine: { title: 'عطر فاخر', desc: 'عطور فاخرة مصنوعة من مستخلصات نباتية نادرة وروائح فاخرة.' },
        essential: { title: 'الزيوت العطرية', desc: 'زيوت عطرية نقية علاجية للعلاج بالروائح والعافية.' },
        home: { title: 'روائح المنزل', desc: 'أنشئ أجواءً مع ناشراتنا الرائعة ومعطرات الغرف.' },
        bulk: { title: 'طلبات بالجملة', desc: 'زيوت عطرية وعطور بالجملة للشركات والمصنعين.' }
      },
      products: {
        label: 'مجموعة مختارة',
        title: 'زيوت عطرية فاخرة',
        desc: 'اكتشف مجموعتنا المختارة من أجود الزيوت العطرية في العالم، من مزارع مستدامة ومقطرة بإتقان.',
        viewProduct: 'عرض المنتج'
      },
      custom: {
        label: 'إبداع مخصص',
        title: 'تصاميم عطرية مخصصة',
        text1: 'أنشئ عطرك المميز مع خدمة تصميم العطور المخصصة. يعمل خبراؤنا معك بشكل وثيق لتطوير تركيبات فريدة تناسب هوية علامتك التجارية.',
        text2: 'من الفكرة إلى المنتج النهائي، نرشدك خلال كل خطوة من عملية الإبداع، لضمان أن يصبح عطرك توقيعاً لا يُنسى.',
        feat1: 'خلط مخصص',
        feat2: 'حصري للعلامة',
        feat3: 'تغليف مخصص',
        feat4: 'تحليل السوق',
        btn: 'ابدأ مشروعك'
      },
      news: {
        label: 'آخر التحديثات',
        title: 'الأخبار والرؤى',
        readMore: 'اقرأ المزيد'
      },
      career: {
        label: 'انضم إلى فريقنا',
        title: 'فرص العمل',
        text: 'نحن نبحث دائماً عن أفراد متحمسين يشاركوننا التزامنا بفن العطر. انضم إلى فريقنا من خبراء العطور والكيميائيين والمبتكرين.',
        btn: 'عرض الوظائف المفتوحة'
      }
    }
  }[language];

  const stats = [
    { number: '30+', label: t.stats.years },
    { number: '500+', label: t.stats.oils },
    { number: '50K+', label: t.stats.clients },
    { number: '100%', label: t.stats.natural },
  ];

  const services = [
    { icon: FlaskConical, ...t.services.fine, price: 150 },
    { icon: Leaf, ...t.services.essential, price: 85 },
    { icon: Globe, ...t.services.home, price: 65 },
    { icon: Award, ...t.services.bulk, price: 45 },
  ];

  const aboutFeatures = [
    { icon: Leaf, text: t.about.feat1 },
    { icon: FlaskConical, text: t.about.feat2 },
    { icon: Globe, text: t.about.feat3 },
    { icon: Award, text: t.about.feat4 },
  ];

  const customFeatures = [
    { icon: FlaskConical, text: t.custom.feat1 },
    { icon: Award, text: t.custom.feat2 },
    { icon: Globe, text: t.custom.feat3 },
    { icon: Leaf, text: t.custom.feat4 },
  ];

  return (
    <div className={isRTL ? 'font-arabic' : ''}>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-primary-light to-primary overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(212,175,55,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(212,175,55,0.05),transparent_40%)]" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="section-label mb-8 inline-block">{t.heroBadge}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight"
          >
            {t.heroTitle.split(' ').map((word, i) => 
              i === t.heroTitle.split(' ').length - 1 ? 
                <span key={i} className="text-gradient"> {word}</span> : 
                <span key={i}> {word}</span>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            {t.heroDesc}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/products" className="btn-primary">
              {t.heroCta1}
            </Link>
            <Link to="#about" className="btn-secondary">
              {t.heroCta2}
            </Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <ChevronDown className="w-8 h-8 text-accent" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-primary/90 to-primary-light/90 py-16 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="text-center">
                  <div className="font-playfair text-4xl md:text-5xl font-bold text-accent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-white/60 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-primary to-primary-light">
                  <img 
                    src="https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=600&h=750&fit=crop" 
                    alt="Essential Oils Laboratory"
                    className="w-full h-full object-cover opacity-80"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-accent to-accent-light rounded-2xl opacity-20 -z-10" />
                <div className="absolute -top-6 -left-6 w-full h-full border-2 border-accent/30 rounded-2xl -z-10" />
              </div>
            </FadeIn>

            <div>
              <FadeIn>
                <span className="section-label mb-4">{t.about.label}</span>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-8">
                  {t.about.title}
                </h2>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="text-text-light leading-relaxed mb-6">
                  {t.about.text1}
                </p>
              </FadeIn>
              <FadeIn delay={0.3}>
                <p className="text-text-light leading-relaxed mb-8">
                  {t.about.text2}
                </p>
              </FadeIn>
              <FadeIn delay={0.4}>
                <div className="grid grid-cols-2 gap-4">
                  {aboutFeatures.map((feat, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                      <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-light rounded-lg flex items-center justify-center text-primary">
                        <feat.icon className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-primary text-sm">{feat.text}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="section-label mb-4">{t.services.label}</span>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
                {t.services.title}
              </h2>
              <p className="text-text-light leading-relaxed">
                {t.services.desc}
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100 hover:border-transparent">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-2xl flex items-center justify-center mb-6 group-hover:from-accent group-hover:to-accent-light transition-all duration-500">
                    <service.icon className="w-8 h-8 text-accent group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="font-playfair text-xl font-bold text-primary mb-3">
                    {service.title}
                  </h3>
                  <p className="text-text-light text-sm leading-relaxed mb-6">
                    {service.desc}
                  </p>
                  <div className="pt-4 border-t border-gray-100">
                    <span className="font-playfair text-2xl font-bold text-accent">
                      {formatPrice(service.price, currency)}
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Products Preview */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(212,175,55,0.1),transparent_50%)]" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <FadeIn>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="section-label mb-4">{t.products.label}</span>
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
                {t.products.title}
              </h2>
              <p className="text-white/60 leading-relaxed">
                {t.products.desc}
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts?.data?.products?.map((product: any, index: number) => (
              <FadeIn key={product.id} delay={index * 0.1}>
                <Link to={`/products/${product.id}`} className="group block">
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-accent/50 transition-all duration-500">
                    <div className="aspect-[4/3] bg-gradient-to-br from-primary-light to-primary flex items-center justify-center relative overflow-hidden">
                      <img 
                        src={product.images?.[0] || 'https://via.placeholder.com/400x300'} 
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      {product.isFeatured && (
                        <span className="absolute top-3 left-3 px-3 py-1 bg-gradient-to-r from-accent to-accent-light text-primary text-xs font-bold rounded-full">
                          Best Seller
                        </span>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="text-accent text-xs font-semibold uppercase tracking-wider mb-2">
                        {product.brand}
                      </div>
                      <h3 className="font-playfair text-lg font-bold text-white mb-2 group-hover:text-accent transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="font-playfair text-xl font-bold text-accent">
                          {formatPrice(product.price, currency)}
                        </span>
                        <span className="text-white/50 text-sm flex items-center gap-1">
                          {t.products.viewProduct} <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            )) || [1, 2, 3, 4].map((_, index) => (
              <FadeIn key={index} delay={index * 0.1}>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden">
                  <div className="aspect-[4/3] bg-gradient-to-br from-primary-light to-primary" />
                  <div className="p-5">
                    <div className="h-4 bg-white/10 rounded w-1/3 mb-2" />
                    <div className="h-6 bg-white/10 rounded w-3/4 mb-2" />
                    <div className="h-8 bg-white/10 rounded w-1/2" />
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Designs Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className={isRTL ? 'order-2' : ''}>
              <FadeIn>
                <span className="section-label mb-4">{t.custom.label}</span>
              </FadeIn>
              <FadeIn delay={0.1}>
                <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-8">
                  {t.custom.title}
                </h2>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="text-text-light leading-relaxed mb-6">
                  {t.custom.text1}
                </p>
              </FadeIn>
              <FadeIn delay={0.3}>
                <p className="text-text-light leading-relaxed mb-8">
                  {t.custom.text2}
                </p>
              </FadeIn>
              <FadeIn delay={0.4}>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {customFeatures.map((feat, index) => (
                    <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                      <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-light rounded-lg flex items-center justify-center text-primary">
                        <feat.icon className="w-5 h-5" />
                      </div>
                      <span className="font-semibold text-primary text-sm">{feat.text}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>
              <FadeIn delay={0.5}>
                <Link to="/custom-design" className="btn-primary">
                  {t.custom.btn}
                </Link>
              </FadeIn>
            </div>

            <FadeIn className={isRTL ? 'order-1' : ''}>
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-primary to-primary-light">
                  <img 
                    src="https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=750&fit=crop" 
                    alt="Custom Fragrance Design"
                    className="w-full h-full object-cover opacity-80"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Career Section */}
      <section className="py-24 bg-gradient-to-br from-primary to-primary-light relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08),transparent_60%)]" />

        <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <FadeIn>
            <span className="section-label mb-4">{t.career.label}</span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-6">
              {t.career.title}
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-white/70 text-lg leading-relaxed mb-10">
              {t.career.text}
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <Link to="/careers" className="btn-secondary border-accent text-accent hover:bg-accent hover:text-primary">
              {t.career.btn}
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
};

export default HomePage;