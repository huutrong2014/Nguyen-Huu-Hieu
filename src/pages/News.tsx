import React from 'react';
import { Link } from 'react-router-dom';
import { useNews } from '../NewsContext';
import { useI18n } from '../i18n';
import { Calendar, ArrowRight } from 'lucide-react';

export function News() {
  const { news } = useNews();
  const { lang, t } = useI18n();

  const publishedNews = news.filter(n => n.isPublished).sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-serif text-gray-900 mb-4">{t('nav.news')}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {lang === 'vi' ? 'Cập nhật những thông tin mới nhất về trà xanh, kiến thức văn hóa trà và các hoạt động của Trà Shan Mộc.' :
             lang === 'en' ? 'Stay updated with the latest news about green tea, tea culture knowledge, and activities of Shan Moc Tea.' :
             '随时了解有关绿茶的最新消息、茶文化知识以及 Shan Moc Tea 的活动。'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publishedNews.map(article => (
            <article key={article.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col">
              <div className="relative h-64 overflow-hidden">
                <img src={article.image || undefined} alt={article.title[lang]} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center text-xs text-gray-500 mb-3 gap-2">
                  <Calendar size={14} />
                  <span>{new Date(article.publishedAt).toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US')}</span>
                </div>
                <h2 className="text-xl font-medium text-gray-900 mb-3 line-clamp-2 hover:text-tea-green transition-colors">
                  <Link to={`/news/${article.slug}`}>{article.title[lang]}</Link>
                </h2>
                <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-1">
                  {article.summary[lang]}
                </p>
                <Link to={`/news/${article.slug}`} className="text-tea-green font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  {lang === 'vi' ? 'Đọc tiếp' : lang === 'en' ? 'Read more' : '阅读更多'} <ArrowRight size={16} />
                </Link>
              </div>
            </article>
          ))}
          {publishedNews.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-12">
              {lang === 'vi' ? 'Chưa có bài viết nào.' : 'No articles found.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
