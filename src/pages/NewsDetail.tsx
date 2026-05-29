import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useNews } from '../NewsContext';
import { useI18n } from '../i18n';
import { Calendar, ArrowLeft } from 'lucide-react';

export function NewsDetail() {
  const { slug } = useParams();
  const { news } = useNews();
  const { lang, t } = useI18n();

  const article = news.find(n => n.slug === slug && n.isPublished);

  if (!article) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-xl text-gray-500">{lang === 'vi' ? 'Bài viết không tồn tại' : 'Article not found'}</p>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/news" className="text-tea-green mb-8 inline-flex items-center gap-2 hover:underline">
          <ArrowLeft size={16} /> {t('nav.news')}
        </Link>
        
        <header className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6 leading-tight">
            {article.title[lang]}
          </h1>
          <div className="flex items-center justify-center text-sm text-gray-500 gap-2">
            <Calendar size={16} />
            <span>{new Date(article.publishedAt).toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US', {
              year: 'numeric', month: 'long', day: 'numeric'
            })}</span>
          </div>
        </header>

        <div className="rounded-2xl overflow-hidden mb-12 shadow-sm">
          <img src={article.image || undefined} alt={article.title[lang]} className="w-full object-cover max-h-[500px]" />
        </div>

        <div className="prose prose-lg prose-green max-w-none text-gray-700 leading-relaxed">
          {article.content[lang].split('\n').map((paragraph, index) => (
            <p key={index} className="mb-6">{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
