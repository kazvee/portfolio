import { lazy, Suspense, useEffect, useRef, useState } from 'react';

import About from '../components/About';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Navbar from '../components/Navbar';
import Projects from '../components/Projects';
import Snowfall from '../components/Snowfall';
import Blog from '../components/Blog';

import postsData from '../data/posts.json';
import type { Post } from '../components/Blog';

const Contact = lazy(() => import('../components/Contact'));

export default function Home() {
    const [shouldLoadContact, setShouldLoadContact] = useState(false);
    const contactSectionRef = useRef<HTMLElement>(null);

    const posts: Post[] = postsData;

    // Keep latest 3 posts
    const lastPosts = posts.slice(0, 3).map((p) => ({
        ...p,
        description: p.description?.trim() || '',
    }));

    useEffect(() => {
        const element = contactSectionRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setShouldLoadContact(true);
                    observer.disconnect();
                }
            },
            {
                rootMargin: '300px',
            },
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <main className="flex min-h-screen flex-col container mx-auto px-4 md:px-12 py-4">
            <Snowfall />
            <Navbar />

            <div className="container mt-12 mx-auto px-4 md:px-12 py-4">
                <Header />

                <section id="about">
                    <About />
                </section>

                <section id="projects">
                    <Projects />
                </section>

                <section id="blog">
                    <Blog posts={lastPosts} />
                </section>

                <section
                    id="contact"
                    ref={contactSectionRef}
                    className="min-h-[420px]"
                >
                    {shouldLoadContact && (
                        <Suspense fallback={null}>
                            <Contact />
                        </Suspense>
                    )}
                </section>
            </div>

            <Footer />
        </main>
    );
}