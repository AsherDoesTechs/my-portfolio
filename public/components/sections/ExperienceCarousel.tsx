"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useSound } from "@pipiu/next";
import styles from "./ExperienceCarousel.module.css";

interface Experience {
  id: number;
  title: string;
  organization: string;
  date: string;
  image: string;
  description: string;
}

const experiences: Experience[] = [
  {
    id: 1,
    title: "On-the-Job Training",
    organization: "Software Engineer Experience",
    date: "2026",
    image: "/img/experience/OJT_Training.jpeg",
    description:
      "Gained practical experience in a professional workplace environment while applying my technical knowledge and developing professional skills.",
  },

  // Add more experiences here.
  // {
  //   id: 2,
  //   title: "Software Development",
  //   organization: "Development Experience",
  //   date: "2025",
  //   image: "/img/experience/Software_Development.jpeg",
  //   description:
  //     "Worked on software development tasks and contributed to application development.",
  // },

  // {
  //   id: 3,
  //   title: "Team Collaboration",
  //   organization: "Work Experience",
  //   date: "2025",
  //   image: "/img/experience/Team_Collaboration.jpeg",
  //   description:
  //     "Collaborated with team members and participated in professional development activities.",
  // },
];

export default function ExperienceCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const { play: playSwipe } = useSound("swipe");
  const { play: playOpen } = useSound("open");
  const { play: playClose } = useSound("close");

  const totalExperiences = experiences.length;

  /*
   * Get the correct index while allowing
   * the carousel to loop infinitely.
   */
  const getIndex = useCallback(
    (index: number) => (index + totalExperiences) % totalExperiences,
    [totalExperiences],
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  /*
   * Automatically move the carousel.
   */
  useEffect(() => {
    if (totalExperiences <= 1 || isFullscreen || prefersReducedMotion) {
      return;
    }

    const interval = window.setInterval(() => {
      setCurrentIndex((previousIndex) => getIndex(previousIndex + 1));
    }, 5000);

    return () => window.clearInterval(interval);
  }, [totalExperiences, isFullscreen, prefersReducedMotion, getIndex]);

  /*
   * Move carousel to the previous item.
   */
  const goToPrevious = (event?: React.MouseEvent<HTMLButtonElement>) => {
    if (event) {
      void playSwipe(undefined, event.nativeEvent);
    } else {
      void playSwipe();
    }

    setCurrentIndex((previousIndex) => getIndex(previousIndex - 1));
  };

  /*
   * Move carousel to the next item.
   */
  const goToNext = (event?: React.MouseEvent<HTMLButtonElement>) => {
    if (event) {
      void playSwipe(undefined, event.nativeEvent);
    } else {
      void playSwipe();
    }

    setCurrentIndex((previousIndex) => getIndex(previousIndex + 1));
  };

  /*
   * Clicking a side image moves it into the center.
   */
  const goToSlide = (
    index: number,
    event?: React.MouseEvent<HTMLButtonElement>,
  ) => {
    if (event) {
      void playSwipe(undefined, event.nativeEvent);
    } else {
      void playSwipe();
    }

    setCurrentIndex(index);
  };

  /*
   * Open fullscreen.
   */
  const openFullscreen = (event?: React.SyntheticEvent) => {
    if (event) {
      void playOpen(undefined, event.nativeEvent);
    } else {
      void playOpen();
    }

    setIsFullscreen(true);
  };

  /*
   * Close fullscreen.
   */
  const closeFullscreen = () => {
    if (!isFullscreen) return;

    void playClose();
    setIsFullscreen(false);
  };

  /*
   * Keyboard support for fullscreen.
   */
  useEffect(() => {
    if (isFullscreen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        setCurrentIndex((previousIndex) => getIndex(previousIndex - 1));
      }

      if (event.key === "ArrowRight") {
        setCurrentIndex((previousIndex) => getIndex(previousIndex + 1));
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen, getIndex]);

  /*
   * Focus trap and focus restore for the fullscreen dialog.
   */
  useEffect(() => {
    if (!isFullscreen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsFullscreen(false);
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isFullscreen]);

  /*
   * Current center experience.
   */
  const currentExperience = experiences[currentIndex];

  /*
   * If there is only one experience,
   * we only display the center card.
   */
  const visibleExperiences =
    totalExperiences === 1
      ? [
          {
            experience: currentExperience,
            position: "center",
          },
        ]
      : [
          {
            experience: experiences[getIndex(currentIndex - 1)],
            position: "left",
          },
          {
            experience: experiences[currentIndex],
            position: "center",
          },
          {
            experience: experiences[getIndex(currentIndex + 1)],
            position: "right",
          },
        ];

  return (
    <>
      <section className={styles.experienceSection} id="experience">
        <div className={styles.experienceContainer}>
          {/* HEADER */}

          <div className={styles.experienceHeader}>
            <span className={styles.experienceLabel}>EXPERIENCE</span>

            <h2>
              My Professional
              <span> Experience</span>
            </h2>

            <p>
              A collection of my professional experiences, OJT, and
              opportunities where I developed my technical and professional
              skills.
            </p>
          </div>

          {/* CAROUSEL */}

          <div className={styles.carouselWrapper}>
            {totalExperiences > 1 && (
              <button
                type="button"
                className={`${styles.carouselButton} ${styles.previousButton}`}
                onClick={goToPrevious}
                aria-label="Previous experience"
              >
                <span>←</span>
              </button>
            )}

            <div className={styles.carouselTrack}>
              {visibleExperiences.map(({ experience, position }) => (
                <article
                  key={`${experience.id}-${position}`}
                  className={`${styles.experienceCard} ${styles[position]}`}
                  onClick={(event) => {
                    if (position === "center") {
                      openFullscreen(event);
                    } else {
                      const clickedIndex = experiences.findIndex(
                        (item) => item.id === experience.id,
                      );

                      goToSlide(clickedIndex);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();

                      if (position === "center") {
                        openFullscreen();
                      } else {
                        const clickedIndex = experiences.findIndex(
                          (item) => item.id === experience.id,
                        );

                        goToSlide(clickedIndex);
                      }
                    }
                  }}
                  aria-label={
                    position === "center"
                      ? `View ${experience.title} fullscreen`
                      : `Move ${experience.title} to center`
                  }
                >
                  <div className={styles.imageWrapper}>
                    <Image
                      src={experience.image}
                      alt={experience.title}
                      fill
                      sizes="(max-width: 700px) 85vw, 650px"
                      className={styles.experienceImage}
                    />

                    {position === "center" && (
                      <div className={styles.imageHint}>
                        <span>⛶</span>
                        <span>Click to view</span>
                      </div>
                    )}
                  </div>

                  <div className={styles.cardContent}>
                    <div className={styles.cardMeta}>
                      <span>{experience.organization}</span>

                      <span aria-hidden="true">•</span>

                      <span>{experience.date}</span>
                    </div>

                    <h3>{experience.title}</h3>

                    <p>{experience.description}</p>
                  </div>
                </article>
              ))}
            </div>

            {totalExperiences > 1 && (
              <button
                type="button"
                className={`${styles.carouselButton} ${styles.nextButton}`}
                onClick={goToNext}
                aria-label="Next experience"
              >
                <span>→</span>
              </button>
            )}
          </div>

          {/* INDICATORS */}

          {totalExperiences > 1 && (
            <div className={styles.indicators}>
              {experiences.map((experience, index) => (
                <button
                  type="button"
                  key={experience.id}
                  className={`${styles.indicator} ${
                    index === currentIndex ? styles.active : ""
                  }`}
                  onClick={(event) => goToSlide(index, event)}
                  aria-label={`Show ${experience.title}`}
                  aria-current={index === currentIndex ? "true" : undefined}
                />
              ))}
            </div>
          )}

          {/* HELPER TEXT */}

          {totalExperiences > 1 && (
            <div className={styles.carouselHint}>
              <span>←</span>
              <span>Click an image to focus it</span>
              <span>→</span>
            </div>
          )}
        </div>
      </section>

      {/* FULLSCREEN IMAGE */}

      {isFullscreen && (
        <div
          ref={dialogRef}
          className={styles.fullscreenOverlay}
          onClick={closeFullscreen}
          role="dialog"
          aria-modal="true"
          aria-label={currentExperience.title}
        >
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeButton}
            onClick={closeFullscreen}
            aria-label="Close fullscreen image"
          >
            ×
          </button>

          <div
            className={styles.fullscreenImageWrapper}
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={currentExperience.image}
              alt={currentExperience.title}
              fill
              sizes="100vw"
              className={styles.fullscreenImage}
              priority
            />
          </div>

          <div className={styles.fullscreenCaption}>
            <h3>{currentExperience.title}</h3>

            <p>
              {currentExperience.organization} • {currentExperience.date}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
