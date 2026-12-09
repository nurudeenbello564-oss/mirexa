/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutPage } from './components/AboutPage';
import { AboutSection } from './components/AboutSection';
import { AuthorDetailPage } from './components/AuthorDetailPage';
import { AuthorsMarqueeSection } from './components/AuthorsMarqueeSection';
import { AuthorsPage } from './components/AuthorsPage';
import { BookDetailPage } from './components/BookDetailPage';
import { BooksMarqueeSection } from './components/BooksMarqueeSection';
import { BooksPage } from './components/BooksPage';
import { ContactPage } from './components/ContactPage';
import { FilmTvPage } from './components/FilmTvPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InternationalRightsPage } from './components/InternationalRightsPage';
import { ResourcePage } from './components/ResourcePage';
import { SubmissionsPage } from './components/SubmissionsPage';
import { TeamMemberDetailPage } from './components/TeamMemberDetailPage';
import { TeamPage } from './components/TeamPage';
import { useAppRoute } from './lib/router';

export default function App() {
  const route = useAppRoute();

  const renderPage = () => {
    switch (route.name) {
      case 'home':
        return (
          <>
            <HeroSection />
            <BooksMarqueeSection />
            <AuthorsMarqueeSection />
            <AboutSection />
          </>
        );
      case 'books':
        return <BooksPage />;
      case 'book-detail':
        return <BookDetailPage bookId={route.id} />;
      case 'authors':
        return <AuthorsPage />;
      case 'author-detail':
        return <AuthorDetailPage authorId={route.id} />;
      case 'team':
        return <TeamPage />;
      case 'team-detail':
        return <TeamMemberDetailPage memberId={route.id} />;
      case 'about':
        return <AboutPage />;
      case 'film-and-tv':
        return <FilmTvPage />;
      case 'international-rights':
        return <InternationalRightsPage />;
      case 'submissions':
        return <SubmissionsPage />;
      case 'contact':
        return <ContactPage />;
      case 'resource':
        return <ResourcePage resourceId={route.id} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#121212] text-white">
      <Header currentRoute={route} />

      <main className="flex-1">{renderPage()}</main>

      <Footer />
    </div>
  );
}
