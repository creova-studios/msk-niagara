import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { publicAsset } from '../utils/publicAsset';
import { pickLocale } from '../../lib/sanity/locale';
import type { ResearchProject } from '../../lib/sanity/queries/researchProject';
import { HUB_STYLE, type HubKey } from './brand';
import { Link } from './LocalizedLink';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { useIsMobile } from './ui/use-mobile';

const hubImages: Record<HubKey, string> = {
  childhood: '/campus/childhood-hub-summary.jpg',
  health: '/community/health-literacy-symposium.jpg',
  identity: '/campus/st-catharines-birdseye.jpg',
};

type HubSummary = { key: HubKey; title: string; desc: string };

export function ResearchHubExplorer({ hubs, projects }: { hubs: HubSummary[]; projects: ResearchProject[] }) {
  const { language } = useLanguage();
  const en = language === 'en';
  const isMobile = useIsMobile();

  return (
    <Tabs defaultValue="childhood" orientation={isMobile ? 'vertical' : 'horizontal'} className="mt-10 gap-0 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm">
      <TabsList
        aria-label={en ? 'Research hubs' : 'Pôles de recherche'}
        className="grid h-auto w-full grid-cols-1 gap-1 rounded-none border-b border-stone-100 bg-white p-2 md:grid-cols-3"
      >
        {hubs.map((hub) => {
          const style = HUB_STYLE[hub.key];
          return (
            <TabsTrigger
              key={hub.key}
              value={hub.key}
              className="h-auto min-w-0 justify-start gap-3 whitespace-normal rounded-xl px-4 py-3 text-left text-ink hover:bg-paper data-[state=active]:bg-ink data-[state=active]:text-white"
            >
              <span className={`shrink-0 rounded px-2 py-1 text-xs ${style.solid} ${style.onSolid}`} aria-hidden="true">{style.number}</span>
              {hub.title}
            </TabsTrigger>
          );
        })}
      </TabsList>
      {hubs.map((hub) => {
        const style = HUB_STYLE[hub.key];
        const related = projects.filter((project) => project.hub?.slug === hub.key).slice(0, 3);

        return (
          <TabsContent key={hub.key} value={hub.key} className="m-0 grid outline-offset-[-4px] motion-safe:animate-fade-in-up md:grid-cols-[1fr_1fr]">
            <div className="flex flex-col items-start p-6 sm:p-9 lg:p-12">
              <h3 className="mb-3 !text-3xl">{hub.title}</h3>
              <p className="max-w-lg leading-relaxed">{hub.desc}</p>
              {related.length > 0 && (
                <div className="mb-6 mt-3">
                  <p id={`projects-${hub.key}`} className="!mb-2 text-xs font-semibold uppercase tracking-wide text-teal-700">
                    {en ? 'Related projects' : 'Projets connexes'}
                  </p>
                  <ul aria-labelledby={`projects-${hub.key}`} className="space-y-2">
                    {related.map((project) => (
                      <li key={project._id} className="flex items-baseline gap-3 text-sm text-ink">
                        <span className={`h-2 w-2 shrink-0 rounded-full ${style.solid}`} aria-hidden="true" />
                        {pickLocale(project.title, language)}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <Link to={style.href} className="btn btn-primary mt-auto">
                {en ? 'Explore Hub' : 'Explorer le pôle'}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="relative min-h-48 overflow-hidden bg-paper">
              <img src={publicAsset(hubImages[hub.key])} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <span className={`absolute inset-x-0 bottom-0 h-1.5 ${style.solid}`} aria-hidden="true" />
            </div>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
