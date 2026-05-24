/* eslint-disable @next/next/no-img-element */
import { ThemeToggle } from '@/components/ThemeToggle';
import { cn } from '@/lib/cn';

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-white dark:bg-black dark:[--pattern:var(--color-neutral-800)] [--pattern:var(--color-neutral-300)]">
      <div className="relative max-w-7xl mx-auto w-full h-full flex items-center justify-center">
        <HorizontalScale className="absolute top-0 w-screen mx-auto " />
        <HorizontalScale className="absolute bottom-0 w-screen mx-auto " />

        <VerticalScale className="absolute left-0 h-screen mx-auto " />
        <VerticalScale className="absolute right-0 h-screen mx-auto " />

        <div className="size-full p-10 ">
          <div className="relative p-10 size-full flex flex-col justify-between">
            <img
              src="./hero-dark.jpg"
              alt="image"
              className="absolute inset-0 w-full h-full object-cover mask-b-from-70% hidden dark:block"
            />
            <img
              src="./hero-light.png"
              alt="image"
              className="absolute inset-0 w-full h-full object-cover mask-radial-from-50% mask-b-from-10% mask-t-from-90% block dark:hidden"
            />
            <nav className="flex items-center justify-between relative z-20">
              <div className="flex items-center gap-6">
                <h2 className="tracking-tight font-medium pt-0.5 text-md bg-clip-text text-transparent bg-linear-to-r from-blue-600/80 to-blue-400 text-shadow-lg text-shadow-white/5  cursor-pointer">
                  CLONELY
                </h2>
                <div className="flex items-center gap-6 pt-[4]">
                  <a
                    href="#"
                    className="text-neutral-600 dark:text-neutral-300 text-xs dark:text-shadow-black-200 font-medium hover:text-black dark:hover:text-white transition-colors"
                  >
                    Features
                  </a>
                  <a
                    href="#"
                    className="text-neutral-600 dark:text-neutral-300 text-xs dark:text-shadow-black-200 font-medium hover:text-black dark:hover:text-white transition-colors"
                  >
                    Pricing
                  </a>
                  <a
                    href="#"
                    className="text-neutral-600 dark:text-neutral-300 text-xs dark:text-shadow-black-200 font-medium hover:text-black dark:hover:text-white transition-colors"
                  >
                    About us
                  </a>
                </div>
              </div>
              <div className="gap-2 flex items-center">
                <button className="px-2 py-2 text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors dark:text-shadow-lg dark:text-shadow-black-200 text-xs">
                  read documentation
                </button>
                <button className="px-4 py-2 rounded-md bg-linear-to-t from-blue-700 to-blue-500 text-white text-shadow-lg text-shadow-black-200 text-xs">
                  Try For Free
                </button>{' '}
                <ThemeToggle />{' '}
              </div>
            </nav>
            <div className="flex flex-col text-neutral-900 dark:text-white relative z-20">
              <h1 className="tracking-tight text-neutral-900 dark:text-white/90 text-7xl font-medium max-w-4xl drop-shadow-sm dark:drop-shadow-md">
                The only AI capable of deep cloning vedio
              </h1>
              <p className="tracking-tight text-neutral-600 dark:text-neutral-300 text-2xl max-w-2xl mt-8 drop-shadow-sm dark:drop-shadow-md">
                Pass in a URL, and Deepclone Ai will clone the voice of person
                in the vedio, Try for free, no credit card required.
              </p>
              <div className="flex items-center gap-2 mt-8 relative z-20 cursor-pointer">
                <button className="px-4 py-2 rounded-md bg-linear-to-t from-blue-700 to-blue-500 text-white text-shadow-lg text-shadow-black-200 active:scale-98 transition-all duration-200 cursor-pointer">
                  Try For Free
                </button>
                <button className="px-2 py-2 text-neutral-600 dark:text-neutral-200 hover:text-black dark:hover:text-white transition-colors dark:text-shadow-lg dark:text-shadow-black-200">
                  read documentation
                </button>
              </div>
            </div>
            <Line className="mask-b-from-10% absolute inset-x-0 top-0" />
            <Line className="mask-t-from-10% absolute inset-x-0 bottom-0" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

const Line = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        'h-12 w-full bg-[repeating-linear-gradient(to_bottom,var(--pattern)_0,var(--pattern)_1px,transparent_1px,transparent_0.5rem)]',
        className
      )}
    ></div>
  );
};

const HorizontalScale = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        'h-10 w-full bg-[repeating-linear-gradient(315deg,var(--pattern)_0,var(--pattern)_1px,transparent_1px,transparent_50%)] bg-size-[10px_10px] border-y border-neutral-300 dark:border-neutral-800',
        className
      )}
    ></div>
  );
};

const VerticalScale = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        'w-10 h-full bg-[repeating-linear-gradient(315deg,var(--pattern)_0,var(--pattern)_1px,transparent_1px,transparent_50%)] bg-size-[10px_10px] border-x border-neutral-300 dark:border-neutral-800',
        className
      )}
    ></div>
  );
};


