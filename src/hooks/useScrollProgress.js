import { useEffect, useState } from "react";

const useScrollProgress = () => {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const updateScrollProgress = () => {
            const scrollTop =
                window.scrollY || document.documentElement.scrollTop;

            const scrollHeight =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;

            if (scrollHeight <= 0) {
                setScrollProgress(0);
                return;
            }

            const progress = (scrollTop / scrollHeight) * 100;

            setScrollProgress(Math.min(100, Math.max(0, progress)));
        };

        updateScrollProgress();

        window.addEventListener("scroll", updateScrollProgress, {
            passive: true,
        });

        window.addEventListener("resize", updateScrollProgress);

        return () => {
            window.removeEventListener("scroll", updateScrollProgress);
            window.removeEventListener("resize", updateScrollProgress);
        };
    }, []);

    return scrollProgress;
};

export default useScrollProgress;