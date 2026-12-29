"use client";

export const dynamic = "force-dynamic";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/data/siteConfig";
import { Box, Button, Container, Grid, Heading, HStack, SimpleGrid, Text, VStack } from "@/components/site/layoutPrimitives";
import { FadeIn } from "@/components/site/motionUtils";

const sections = [
  {
    id: "imaging",
    title: "Imaging",
    subtitle: "Multi-modality imaging with clear prep guidance and quick reporting — available at Jade Arcade, Paradise, Secunderabad.",
    items: [
      {
        title: "Ultra-Fast Multi-Slice CT",
        desc: "CT scan in Secunderabad and Hyderabad — cross-sectional imaging for head, chest, abdomen and more with low-dose protocols.",
        page_url: "/ct-scan-secunderabad",
        page_label: "CT scan prices and booking"
      },
      {
        title: "Digital X-Ray",
        desc: "Digital X-ray in Secunderabad — high-resolution radiographs with faster image availability and lower repeat rates."
      },
      {
        title: "Digital Mammography",
        desc: "Mammography in Secunderabad — focused breast imaging for screening and diagnostic evaluation."
      },
      {
        title: "DEXA (Bone Mineral Densitometry)",
        desc: "DEXA scan in Hyderabad and Secunderabad — body composition and bone mineral density assessment using GE Lunar DPX-NT. Includes fat %, lean mass and T-score.",
        sample_report_url: "/dexa-body-composition"
      },
      {
        title: "Ultrasound & Colour Doppler",
        desc: "Ultrasound scan in Secunderabad — abdominal, obstetric, pelvic, thyroid, breast and vascular Doppler studies.",
        notes: ["Fasting 6-8 hrs for upper abdomen scans", "Full bladder for pelvic ultrasound"]
      }
    ]
  },
  {
    id: "cardio-neuro",
    title: "Cardio-Pulmonary & Neurology",
    subtitle: "Non-invasive cardiac, pulmonary and neurological tests in Secunderabad, Hyderabad.",
    items: [
      {
        title: "ECG",
        desc: "ECG test in Secunderabad — quick assessment of heart rhythm and basic electrical activity."
      },
      {
        title: "2D-Echo",
        desc: "2D echocardiogram in Secunderabad and Hyderabad — ultrasound-based evaluation of cardiac structure and function."
      },
      {
        title: "EEG",
        desc: "EEG test in Secunderabad — recording of brain electrical activity; commonly used in seizure workup."
      },
      {
        title: "ENMG",
        desc: "ENMG test in Secunderabad — nerve and muscle function studies to evaluate neuropathy and related conditions."
      },
      {
        title: "TMT (Stress Test)",
        desc: "TMT stress test in Secunderabad and Hyderabad — exercise-based evaluation of cardiac performance under monitored load."
      },
      {
        title: "Spirometry (PFT)",
        desc: "Spirometry and pulmonary function test in Secunderabad — lung function testing for obstructive and restrictive airway assessment."
      }
    ]
  },
  {
    id: "pathology",
    title: "Pathology Laboratory",
    subtitle: "NABL accredited pathology laboratory in Secunderabad, Hyderabad — internal quality checks and external quality assurance participation.",
    items: [
      {
        title: "Biochemistry",
        desc: "Liver function test, kidney function test, lipid profile, glucose and metabolic panels — Secunderabad."
      },
      {
        title: "Endocrinology",
        desc: "Thyroid profile (TSH, T3, T4), cortisol, reproductive and other hormones — NABL accredited lab, Secunderabad."
      },
      {
        title: "Haematology",
        desc: "CBC (complete blood count), ESR, coagulation studies and related tests — Hyderabad and Secunderabad."
      },
      {
        title: "Clinical Pathology",
        desc: "Urine routine, stool examination and body fluid analysis — SDRC Diagnostics, Secunderabad."
      },
      {
        title: "Microbiology & Serology",
        desc: "Culture and sensitivity testing, rapid serological tests — NABL accredited laboratory, Secunderabad."
      },
      {
        title: "Cytopathology & Histopathology",
        desc: "FNAC and tissue biopsies reported by specialist pathologists — SDRC Diagnostics, Hyderabad."
      }
    ]
  }
];

const chips = [
  { id: "imaging", label: "CT & Imaging" },
  { id: "imaging", label: "Digital X-Ray" },
  { id: "imaging", label: "Mammography & DEXA" },
  { id: "imaging", label: "Ultrasound & Doppler" },
  { id: "cardio-neuro", label: "ECG & 2D-Echo" },
  { id: "cardio-neuro", label: "TMT & Spirometry" },
  { id: "cardio-neuro", label: "EEG / ENMG" },
  { id: "pathology", label: "Pathology Lab" }
];

const gallery = [
  {
    src: "/assets/sdrc-banner.png",
    alt: "Our New Centre - Paradise, Secunderabad",
    caption: "Our New Centre - Paradise, Secunderabad"
  },
  {
    src: "/assets/sdrc-exterior.jpg",
    alt: "SDRC exterior - Jade Arcade, Paradise",
    caption: "SDRC Exterior - Jade Arcade, Paradise"
  },
  {
    src: "/assets/sdrc-services-menu.jpg",
    alt: "SDRC services menu",
    caption: "Services - Jade Arcade, Paradise"
  },
  {
    src: "/assets/sdrc-main-door.jpg",
    alt: "SDRC main door",
    caption: "Imaging suite - CT, X-Ray and Mammography"
  },
  {
    src: "/assets/sdrc-waiting-area.jpg",
    alt: "SDRC waiting area",
    caption: "Interiors"
  }
];

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "SDRC Diagnostics — Services",
    description: "Multi-specialty diagnostic centre offering imaging (CT, X-ray, ultrasound, DEXA, mammography), cardio-pulmonary tests (ECG, 2D-Echo, TMT, spirometry), neurology (EEG, ENMG), and NABL-accredited pathology laboratory services in Secunderabad, Hyderabad.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "101, Jade Arcade (Corporate Block), Paradise, MG Road",
      addressLocality: "Secunderabad",
      addressRegion: "Telangana",
      postalCode: "500003",
      addressCountry: "IN"
    },
    hasOfferingCategory: [
      {
        "@type": "MedicalService",
        name: "Imaging Services",
        description: "CT, X-ray, ultrasound, DEXA, mammography with same-day reporting"
      },
      {
        "@type": "MedicalService",
        name: "Cardio-Pulmonary Tests",
        description: "ECG, 2D-Echo, TMT stress test, spirometry for heart and lung assessment"
      },
      {
        "@type": "MedicalService",
        name: "Neurology Tests",
        description: "EEG and ENMG for neurological evaluation"
      },
      {
        "@type": "MedicalService",
        name: "Pathology Laboratory",
        description: "NABL-accredited biochemistry, haematology, microbiology and histopathology"
      },
      {
        "@type": "MedicalService",
        name: "Home Sample Collection",
        description: "Trained phlebotomists for home-based blood and urine collection"
      }
    ]
  }
];

export default function ServicesPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeImage = useMemo(() => gallery[activeIndex] || gallery[0], [activeIndex]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const media = window.matchMedia("(max-width: 767px)");
    if (!media.matches) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((idx) => (idx + 1) % gallery.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      {structuredData.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
      <Box className="services-hero-bg" py={{ base: 10, md: 14 }}>
        <Container maxW="1200px">
          <Grid templateColumns={{ base: "1fr", lg: "1.05fr .95fr" }} gap={10} alignItems="start">
            <Box>
              <Text
                as="span"
                className="chip chip-teal"
                display="inline-flex"
                fontSize="xs"
                fontWeight="700"
                textTransform="uppercase"
                letterSpacing="wide"
              >
                Imaging • Cardio & Neuro • Pathology
              </Text>

              <Heading mt={4} size={{ base: "2xl", md: "5xl" }} color="gray.800" className="hero-title">
                A New Centre backed by
                <Box as="span" color="teal.700" className="hero-subline">
                  40 Years of Trusted Care
                </Box>
              </Heading>

              <Text mt={4} fontSize="lg" color="gray.700" display={{ base: "none", md: "block" }}>
                Imaging, cardio-pulmonary, neurology and a full-service pathology lab at Jade Arcade, Paradise.
              </Text>

              <HStack mt={5} spacing={2} flexWrap="wrap" display={{ base: "none", md: "flex" }}>
                {chips.map((chip) => (
                  <Link key={chip.label} href={"#" + chip.id}>
                    <Box
                      px={3}
                      py={1.5}
                      bg="white"
                      border="1px solid"
                      borderColor="teal.100"
                      borderRadius="full"
                      fontSize="xs"
                      color="gray.700"
                      className="shadow-soft hover:border-[var(--sdrc-teal)] hover:text-[var(--sdrc-teal-deep)]"
                      transition="all .15s ease"
                    >
                      {chip.label}
                    </Box>
                  </Link>
                ))}
              </HStack>
            </Box>

            <Box className="soft-card" p={{ base: 3, md: 4 }}>
              <Box
                borderRadius="xl"
                overflow="hidden"
                bg="gray.50"
                position="relative"
                cursor="zoom-in"
                onClick={() => setLightboxOpen(true)}
                onTouchStart={(event) => setTouchStartX(event.touches[0]?.clientX ?? null)}
                onTouchEnd={(event) => {
                  const endX = event.changedTouches[0]?.clientX ?? null;
                  if (touchStartX == null || endX == null) return;
                  const delta = endX - touchStartX;
                  if (Math.abs(delta) < 40) return;
                  if (delta < 0) setActiveIndex((idx) => (idx + 1) % gallery.length);
                  if (delta > 0) setActiveIndex((idx) => (idx - 1 + gallery.length) % gallery.length);
                }}
              >
                <Box position="relative" w="full" h={{ base: "240px", sm: "300px", md: "340px" }}>
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    style={{ objectFit: "contain" }}
                    sizes="(max-width: 768px) 100vw, 520px"
                    priority
                  />
                </Box>
                <Box position="absolute" bottom={0} left={0} right={0} bg="blackAlpha.600" px={3} py={2}>
                  <Text color="white" fontSize="xs" fontWeight="600">
                    {activeImage.caption}
                  </Text>
                </Box>
              </Box>

              <HStack mt={2} justify="center" spacing={2} display={{ base: "flex", md: "none" }}>
                {gallery.map((img, idx) => (
                  <Box
                    key={img.src}
                    as="button"
                    type="button"
                    aria-label={"Show " + img.caption}
                    onClick={() => setActiveIndex(idx)}
                    w={idx === activeIndex ? "22px" : "8px"}
                    h="8px"
                    borderRadius="full"
                    bg={idx === activeIndex ? "teal.600" : "teal.200"}
                    transition="all .2s ease"
                  />
                ))}
              </HStack>
              <Text mt={1} fontSize="xs" color="gray.500" textAlign="center" display={{ base: "block", md: "none" }}>
                Swipe to view more images
              </Text>
              <Text mt={1} fontSize="xs" color="gray.500" textAlign="center" display={{ base: "none", md: "block" }}>
                Click image to open gallery
              </Text>

              <SimpleGrid columns={4} spacing={2} mt={3} display={{ base: "none", md: "grid" }}>
                {gallery.map((img, idx) => (
                  <Box
                    as="button"
                    type="button"
                    key={img.src}
                    className="aspect-[4/3] w-full overflow-hidden rounded-md bg-white transition hover:border-[var(--sdrc-teal)]"
                    borderWidth={idx === activeIndex ? "2px" : "1px"}
                    borderColor={idx === activeIndex ? "teal.500" : "gray.200"}
                    onClick={() => setActiveIndex(idx)}
                    aria-label={"Show " + img.caption}
                  >
                    <Box position="relative" w="full" h="full" bg="gray.50">
                      <Image src={img.src} alt={img.alt} fill style={{ objectFit: "cover" }} sizes="120px" />
                    </Box>
                  </Box>
                ))}
              </SimpleGrid>
            </Box>
          </Grid>
        </Container>
      </Box>

      <Container maxW="1200px" py={12}>
        <VStack align="stretch" gap={10}>
          {sections.map((section) => (
            <FadeIn key={section.id}>
              <Box id={section.id} scrollMarginTop="110px">
                <span className="chip chip-teal" style={{ marginBottom: 12, display: "inline-flex" }}>{section.title}</span>
                <Heading size="xl" mb={2} mt={2}>{section.title}</Heading>
                <Text color="gray.700" mb={6}>{section.subtitle}</Text>
                <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={5}>
                  {section.items.map((item) => (
                    <Box key={item.title} className="soft-card" p={5} style={{ borderTop: "3px solid #008f82" }}>
                      <Text fontWeight="700" color="gray.800">{item.title}</Text>
                      <Text fontSize="sm" color="gray.600" mt={2}>{item.desc}</Text>
                      {Array.isArray(item.notes) && item.notes.length > 0 ? (
                        <VStack align="start" gap={1} mt={3}>
                          {item.notes.map((note) => (
                            <Text key={note} fontSize="xs" color="gray.600">• {note}</Text>
                          ))}
                        </VStack>
                      ) : null}
                      {item.page_url ? (
                        <Box mt={3}>
                          <Link href={item.page_url}>
                            <Text fontSize="xs" fontWeight="700" color="teal.700" className="hover:text-[var(--sdrc-orange)]" textDecoration="underline">
                              {item.page_label || "Learn more"}
                            </Text>
                          </Link>
                        </Box>
                      ) : null}
                      {item.sample_report_url ? (
                        <Box mt={3}>
                          <Link href={item.sample_report_url}>
                            <Text fontSize="xs" fontWeight="700" color="teal.700" className="hover:text-[var(--sdrc-orange)]" textDecoration="underline">
                              Preview sample DEXA report
                            </Text>
                          </Link>
                        </Box>
                      ) : null}
                    </Box>
                  ))}
                </SimpleGrid>
              </Box>
            </FadeIn>
          ))}
        </VStack>
      </Container>

      {siteConfig.functionalMedicineEnabled ? (
        <Container maxW="1200px" py={2}>
          <Box className="soft-card" p={5} style={{ borderTop: "3px solid #008f82" }}>
            <Text fontWeight="700" color="gray.800">Functional medicine: IV infusion (enquiry only)</Text>
            <Text fontSize="sm" color="gray.600" mt={2}>
              Doctor-designed infusion plans, given only after a doctor&apos;s assessment, with progress reviewed by repeating the relevant tests.
            </Text>
            <Box mt={3}>
              <Link href="/functional-medicine">
                <Text fontSize="xs" fontWeight="700" color="teal.700" textDecoration="underline">See how it works</Text>
              </Link>
              <Link href="/iv-wellness-therapy-secunderabad">
                <Text fontSize="xs" fontWeight="700" color="teal.700" textDecoration="underline" mt={1}>IV wellness and vitamin therapy in Secunderabad</Text>
              </Link>
            </Box>
          </Box>
        </Container>
      ) : null}

      <Container maxW="1200px" py={4}>
        <Box textAlign="center" mt={2} mb={10}>
          <Heading size="lg" mb={3}>
            Need help choosing the right test?
          </Heading>
          <Text color="gray.700" mb={6}>
            Call us or WhatsApp your prescription and our team will guide you.
          </Text>
          <HStack justify="center" flexWrap="wrap" gap={3}>
            <Button as={Link} href={"tel:" + siteConfig.phoneTel}>
              Call {siteConfig.phoneDisplay}
            </Button>
            <Button as={Link} href={"https://wa.me/" + siteConfig.whatsappNumber} variant="outline" leftIcon={<FaWhatsapp />}>
              WhatsApp Us
            </Button>
          </HStack>
        </Box>
      </Container>

      {lightboxOpen ? (
        <Box
          position="fixed"
          inset={0}
          zIndex={60}
          bg="blackAlpha.800"
          display="flex"
          alignItems="center"
          justifyContent="center"
          p={{ base: 2, md: 4 }}
          onClick={() => setLightboxOpen(false)}
        >
          <Box
            className="soft-card no-hover-lift"
            w={{ base: "100%", md: "min(1080px, 96vw)" }}
            maxH={{ base: "92vh", md: "94vh" }}
            p={{ base: 2, md: 3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <HStack justify="space-between" mb={2}>
              <Text fontSize={{ base: "sm", md: "md" }} fontWeight="700" color="gray.800">
                {activeImage.caption}
              </Text>
              <Button size="sm" variant="outline" onClick={() => setLightboxOpen(false)}>
                Close
              </Button>
            </HStack>

            <HStack justify="space-between" align="center" gap={2}>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setActiveIndex((idx) => (idx - 1 + gallery.length) % gallery.length)}
              >
                Prev
              </Button>

              <Box position="relative" flex="1" h={{ base: "54vh", md: "70vh" }} borderRadius="lg" overflow="hidden" bg="gray.100">
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  style={{ objectFit: "contain" }}
                  sizes="(max-width: 768px) 100vw, 1000px"
                />
              </Box>

              <Button
                size="sm"
                variant="outline"
                onClick={() => setActiveIndex((idx) => (idx + 1) % gallery.length)}
              >
                Next
              </Button>
            </HStack>

            <HStack mt={3} gap={2} overflowX="auto" pb={1}>
              {gallery.map((img, idx) => (
                <Box
                  key={img.src}
                  as="button"
                  type="button"
                  minW="88px"
                  w="88px"
                  h="66px"
                  className="overflow-hidden rounded-md bg-white transition hover:border-[var(--sdrc-teal)]"
                  borderWidth={idx === activeIndex ? "2px" : "1px"}
                  borderColor={idx === activeIndex ? "teal.500" : "gray.200"}
                  onClick={() => setActiveIndex(idx)}
                >
                  <Box position="relative" w="full" h="full" bg="gray.50">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      style={{ objectFit: "contain" }}
                      sizes="88px"
                    />
                  </Box>
                </Box>
              ))}
            </HStack>
          </Box>
        </Box>
      ) : null}
    </>
  );
}
