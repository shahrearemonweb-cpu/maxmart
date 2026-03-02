import { useNavigate } from 'react-router-dom';
import { Header, Footer, Button } from '../components';

const NotFound = () => {
    const navigate = useNavigate();
    return (
        <>
            <Header />
            <main className="min-h-screen pt-16 md:pt-20 flex items-center justify-center">
                <div className="container py-20 text-center max-w-lg mx-auto">
                    <div className="text-[10rem] leading-none font-black text-[var(--color-border)] select-none mb-0">
                        404
                    </div>
                    <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-3 -mt-4">
                        Page Not Found
                    </h1>
                    <p className="text-[var(--color-text-muted)] mb-8 leading-relaxed">
                        Oops! The page you're looking for doesn't exist or has been moved.
                        Let's get you back on track.
                    </p>
                    <div className="flex gap-3 justify-center flex-wrap">
                        <Button variant="primary" size="lg" onClick={() => window.history.back()}>
                            ← Go Back
                        </Button>
                        <Button variant="secondary" size="lg" onClick={() => navigate('/')}>
                            Home
                        </Button>
                        <Button variant="ghost" size="lg" onClick={() => navigate('/shop')}>
                            Browse Shop
                        </Button>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default NotFound;
