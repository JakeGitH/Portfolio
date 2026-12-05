---
slug: vision-simulator
file: vision-sim.uproject
title: { pl: "Symulator wad wzroku MR", en: "Eye Diseases Simulator" }
status: released
statusNote: { pl: "open source", en: "open source" }
platform: [Meta Quest 3, Meta Quest 3S]
stack: [Unreal Engine 5.6, C++, HLSL / RDG, Passthrough Camera Access, Depth API, MRUK]
summary:
  pl: "Aplikacja mixed reality, która pokazuje prawdziwe otoczenie oczami osoby z jedną z 11 wad i chorób oczu: obraz z kamer passthrough jest przetwarzany na żywo w shaderach HLSL, a wadę wybiera się z menu na dłoni."
  en: "A mixed reality app that shows your real surroundings through the eyes of a person with one of 11 eye conditions: the passthrough camera feed is processed in real time in HLSL shaders, and the condition is picked from a hand menu."
role:
  pl: "Projekt samodzielny, zaliczeniowy z przetwarzania obrazu. Zrobiłem całość: potok przetwarzania obrazu z kamer na GPU (HLSL, Render Dependency Graph), symulacja m.in. daltonizmu, zaćmy, jaskry, AMD, krótkowzroczności i dalekowzroczności, rozmycie zależne od głębi z Depth API oraz menu na dłoni w C++."
  en: "Solo coursework project for an Image Processing class. I built everything: a GPU image processing pipeline for the camera feed (HLSL, Render Dependency Graph), simulating colour blindness, cataract, glaucoma, AMD, myopia, hyperopia and more, depth-dependent blur from the Depth API and a C++ hand menu."
challenges:
  - challenge:
      pl: "Wady refrakcji (krótkowzroczność, dalekowzroczność, prezbiopia) rozmywają obraz zależnie od odległości, a aplikacja dostaje tylko płaski obraz z kamer."
      en: "Refractive errors (myopia, hyperopia, presbyopia) blur the image depending on distance, but the app only gets a flat camera image."
    solution:
      pl: "Siatka 40×30 promieni rzucanych w dane z Depth API (MRUK) buduje mapę wergencji 1/d w teksturze R16F. Z modelu cienkiej soczewki i zakresu akomodacji (wzór Hofstettera) liczę rozmycie każdego piksela w dioptriach, a shader interpoluje między obrazem ostrym i dwoma poziomami rozmycia Gaussa."
      en: "A 40×30 grid of rays cast against Depth API data (MRUK) builds a 1/d vergence map in an R16F texture. Using a thin-lens model and the accommodation range (Hofstetter's formula) I compute per-pixel defocus in diopters, and the shader interpolates between the sharp image and two Gaussian blur levels."
  - challenge:
      pl: "Wszystkie efekty (rozmycia, maski, macierze kolorów, poświata) muszą działać na żywo w goglach, na obrazie z kamer 1280×960."
      en: "All effects (blurs, masks, colour matrices, glare) have to run live on the headset, on a 1280×960 camera feed."
    solution:
      pl: "Potok w HLSL na Render Dependency Graph: zmniejszenie rozdzielczości, separowalny blur Gaussa (najpierw poziomo, potem pionowo) i jeden shader kompozycji, który składa wszystkie efekty."
      en: "An HLSL pipeline on the Render Dependency Graph: downsampling, a separable Gaussian blur (horizontal, then vertical) and a single composite shader that combines every effect."
video: "BAqSFVzxJqw"
preview: "/media/vision-simulator-preview.mp4"
poster: "/media/vision-simulator-poster.webp"
links:
  github: "https://github.com/JakeGitH/EyeDiseasesSimulator"
  apk: "https://github.com/JakeGitH/EyeDiseasesSimulator/releases/latest"
  youtube: "https://youtu.be/BAqSFVzxJqw"
order: 2
featured: true
updated: 2026-12-01   # TODO: real date
---
