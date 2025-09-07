import Image from "next/image"
import Link from "next/link"

type Item = {
  src: string
  alt: string
  href?: string
}

type Props = {
  items: Item[]
  speedSec?: number        // 越小越快，默认 28s 完整循环
  height?: number          // 图片高度，默认 140px
  reverse?: boolean        // 是否反向滚动
  className?: string
}

export function ProjectsMarquee({
  items,
  speedSec = 28,
  height = 140,
  reverse = false,
  className = "",
}: Props) {
  // 确保至少有一个项目才能滚动
  if (items.length === 0) return null;
  
  // 复制项目以实现无缝滚动
  const track = [...items, ...items];
  
  // 计算单个项目宽度（保持16:9比例）
  const itemWidth = Math.round(height * 1.777); // 16/9 = 1.777...
  
  // 生成动画类名，包含速度
  const animationClass = reverse 
    ? `animate-marquee-reverse-${speedSec}`
    : `animate-marquee-${speedSec}`;

  return (
    <section className={`group relative isolate overflow-hidden ${className}`}>
      {/* 渐隐遮罩 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10
          [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      />

      <div className="relative">
        {/* 滚动轨道 */}
        <div
          className={`flex gap-6 will-change-transform transition-all duration-300 ease-in-out 
                     group-hover:[animation-play-state:paused] ${animationClass}`}
          style={{ 
            height,
            // 计算总宽度：项目总宽 + 间隙总宽
            width: `calc(${track.length} * ${itemWidth}px + ${(track.length - 1) * 24}px)`
          }}
        >
          {track.map((item, i) => {
            const content = (
              <div
                key={`${item.src}-${i}`}
                className="relative shrink-0 rounded-xl overflow-hidden border bg-muted 
                           shadow-sm transition-all duration-300 hover:shadow-md"
                style={{ height, width: itemWidth }}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 60vw, 480px"
                  className="object-cover transition-transform duration-700 
                             group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t 
                               from-black/20 to-transparent pointer-events-none" />
              </div>
            );

            return item.href ? (
              <Link
                key={`${item.src}-link-${i}`}
                href={item.href}
                className="focus-visible:outline-none focus-visible:ring-2 
                           focus-visible:ring-blue-600 rounded-xl"
                aria-label={item.alt}
              >
                {content}
              </Link>
            ) : (
              content
            );
          })}
        </div>
      </div>
    </section>
  );
}
    