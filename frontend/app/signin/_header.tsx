'use client';

import { cn } from '@/lib/utils';
import { Shield } from 'lucide-react';

interface HeaderProps {
  pageTitle?: string; // 可选：自定义页面标题，默认值为 “账号登录”
}

export default function Header({ 
  pageTitle = '积木博客', 
}: HeaderProps) {
  return (
    <div 
      className={cn(
        'flex w-full items-center justify-center h-20 px-6 pt-6 pb-4',
        // 视觉分割：底部边框与父容器风格统一
        'border-b border-effects-highlight',
        // 主题色：文本/图标使用项目强调色
        'text-foreground-primary'
      )}
    >
      <div className="flex items-center gap-3">
        {/* TODO: logo */}
        <h1 className="text-xl font-semibold">
          {pageTitle}
        </h1>
      </div>
    </div>
  );
}
    