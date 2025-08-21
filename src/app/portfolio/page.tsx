import PageHeaderPortfolio from '../../components/PageHeaderPortfolio';
import Portfolio from '../../components/Portfolio';
import Gallery from '../../components/Gallery';

export default function PortfolioPage() {
  return (
    <main className="min-h-screen">
      <section id="page-header" className="scroll-mt-16">
        <PageHeaderPortfolio />
      </section>
      <section id="portfolio" className="scroll-mt-16">
        <Portfolio />
      </section>
      <section id="gallery" className="scroll-mt-16">
        <Gallery />
      </section>
    </main>
  );
}