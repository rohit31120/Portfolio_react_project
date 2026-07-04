import { motion } from 'framer-motion';

/**
 * Generic vertical timeline. `items` need: id, title, subtitle, duration, description.
 */
export default function Timeline({ items, icon: Icon }) {
  return (
    <ol className="relative max-w-3xl mx-auto">
      <span
        className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px sm:-translate-x-1/2"
        style={{ backgroundColor: 'var(--color-border)' }}
        aria-hidden="true"
      />

      {items.map((item, index) => {
        const isEven = index % 2 === 0;
        return (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: isEven ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10 last:mb-0
              ${isEven ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}
          >
            {/* Marker */}
            <span
              className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full
                bg-gradient-to-r from-primary to-secondary shadow-glow-sm z-10"
              aria-hidden="true"
            />

            {/* Spacer for desktop symmetric layout */}
            <div className="hidden sm:block flex-1" />

            <div className={`pl-12 sm:pl-0 flex-1 ${isEven ? 'sm:pl-10 sm:text-left' : 'sm:pr-10 sm:text-right'}`}>
              <div className="card p-6 inline-block w-full sm:max-w-md">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1">
                  {item.duration}
                </p>
                <h3 className="font-display text-lg font-semibold flex items-center gap-2">
                  {Icon && <Icon className="w-4 h-4 text-primary flex-shrink-0" aria-hidden="true" />}
                  {item.title}
                </h3>
                <p className="text-sm font-medium mt-0.5" style={{ color: 'var(--color-muted)' }}>
                  {item.subtitle}
                </p>
                <p className="text-sm mt-3" style={{ color: 'var(--color-muted)' }}>
                  {item.description}
                </p>
              </div>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
