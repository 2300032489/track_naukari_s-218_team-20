import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';


const IndustryNews = ({ newsItems }) => {
  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now - time) / (1000 * 60 * 60));
    
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  const getCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case 'technology': return 'bg-primary/10 text-primary';
      case 'finance': return 'bg-success/10 text-success';
      case 'healthcare': return 'bg-secondary/10 text-secondary';
      case 'startup': return 'bg-warning/10 text-warning';
      default: return 'bg-muted text-text-secondary';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-subtle">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text-primary">Industry News</h3>
        <div className="flex items-center space-x-2">
          <Icon name="Rss" size={16} className="text-text-secondary" />
          <span className="text-sm text-text-secondary">Latest updates</span>
        </div>
      </div>
      <div className="space-y-4">
        {newsItems?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Newspaper" size={48} className="mx-auto text-text-secondary mb-3" />
            <p className="text-text-secondary">No news available</p>
            <p className="text-sm text-text-secondary mt-1">Check back later for industry updates</p>
          </div>
        ) : (
          newsItems?.map((news) => (
            <div key={news?.id} className="border border-border rounded-md p-4 hover:shadow-subtle transition-smooth cursor-pointer">
              <div className="flex space-x-3">
                {news?.image && (
                  <div className="w-16 h-16 rounded-md overflow-hidden bg-muted flex-shrink-0">
                    <Image
                      src={news?.image}
                      alt={news?.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(news?.category)}`}>
                      {news?.category}
                    </span>
                    <span className="text-xs text-text-secondary">{formatTimeAgo(news?.publishedAt)}</span>
                  </div>
                  
                  <h4 className="font-medium text-text-primary mb-2 line-clamp-2">{news?.title}</h4>
                  <p className="text-sm text-text-secondary line-clamp-2 mb-2">{news?.summary}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-xs text-text-secondary">
                      <Icon name="Building" size={12} className="mr-1" />
                      <span>{news?.source}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="p-1 rounded hover:bg-muted transition-smooth">
                        <Icon name="Bookmark" size={14} className="text-text-secondary" />
                      </button>
                      <button className="p-1 rounded hover:bg-muted transition-smooth">
                        <Icon name="Share" size={14} className="text-text-secondary" />
                      </button>
                      <button className="p-1 rounded hover:bg-muted transition-smooth">
                        <Icon name="ExternalLink" size={14} className="text-text-secondary" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      {newsItems?.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <Button variant="ghost" size="sm" fullWidth iconName="ExternalLink">
            View More News
          </Button>
        </div>
      )}
    </div>
  );
};

export default IndustryNews;