# RFX-mod coil systems: sourced values

Research date: 2026-12-22. Every value below was read in a document that was opened. Search-result snippets were not used as evidence.
The "what the source says" column paraphrases and gives the exact place; it does not reproduce the source's wording, because the papers are copyrighted.
Coordinates: R = distance from the vertical axis, Z = height above the midplane, r = minor radius measured from R = 2.0 m unless stated.

Tags: **[S]** stated in the source. **[D]** derived here by arithmetic from stated values. **[F]** read by eye from a figure.

## 1. Sources

| id | title | publisher | URL | date | opened | gives |
|---|---|---|---|---|---|---|
| C1 | Recent Results from Real Time Active Control of MHD Modes in RFX-mod (Luchetta et al., FT/P5-1) | IAEA FEC 2006 | https://www-pub.iaea.org/MTCD/Meetings/FEC2006/ft_p5-1.pdf#page=2 | 2006 | yes, full text | saddle coil radius, layout, ratings, sensors, 12 toroidal sectors |
| C2 | RFX: new tools for real-time MHD control (Gnesotto et al., FT/P7-9) | IAEA FEC 2004 (20th) preprints | https://www-pub.iaea.org/MTCD/Meetings/PDFplus/fusion-20-preprints/FT_P7-9.pdf#page=3 | 2004 | yes, full text | saddle turns, housing, position under the toroidal coils, amplifiers |
| C3 | Design and Manufacture of the RFX Magnetizing Winding (Bellina et al.), abstract page | Fusion Technology 15, 938-944, ANS | https://wx1.ans.org/pubs/journals/fst/a_39814 | Mar 1989 | yes, abstract only | magnetising winding: flux, turns, coils, current, voltages, insulation |
| C4 | Design Development and Construction of the RFX Field Shaping Winding (Chitarin et al.), abstract page | Fusion Technology 15, 1032-1038, ANS | https://wx1.ans.org/pubs/journals/fst/a_39828 | Mar 1989 | yes, abstract only | field shaping winding: coils, turns, current, supports |
| C5 | FRIDA code repository (Bonotto, Abate et al.), commit e6efe6698ceb7384eedda53d6214ddc3300f5b5b | GitHub | https://github.com/matteobonotto/frida | commit read Dec 2026 | yes, data files read, no code run | R,Z outlines and turns of all poloidal field coils; saddle conductor sections |
| C6 | RFX-mod2 and its magnetic configuration (one-page sheet) | Consorzio RFX | https://www.igi.cnr.it/wp-content/uploads/2020/03/RFX-magnetc-confinement-.pdf#page=1 | 2020 (URL path) | yes, text and drawings | CAD drawings of the four coil systems, no dimensions |
| C7 | Control system optimization techniques... the RFX-mod experience (Pigatto et al.), paper | IEEE-NPSS Real Time Conf. | https://indico.global/event/6793/contributions/56158/attachments/28277/49062/CR_PosterSession1_054.pdf#page=1 | Jun 2016 | yes, full text | saddle coil position, current, field, cycle rate |
| C8 | EX/P5-23 (Puiatti et al.), RFX-mod results and upgrade | IAEA FEC 2016 | https://conferences.iaea.org/event/98/contributions/12310/attachments/6618/8013/2016_IAEA_paper_puiatti_2.pdf#page=3 | 2016 | yes, full text | support structure radius carrying the coils; toroidal supply upgrade |
| C9 | Overview of the toroidal power supply system of RFX-mod after ten years (Toigo), record | CNR ExploRA | https://explore.cnr.it/resource/item/385202 | 2015 | yes, abstract record, read through a fetch-and-summarise tool | converters and breakers of the toroidal circuit |
| C10 | Status of the RFX-mod2 upgrade (Marrelli et al.), abstract | IAEA FEC 2020 | https://conferences.iaea.org/event/214/contributions/17592/contribution.pdf | May 2021 | yes, full text | what RFX-mod2 changes |
| C11 | Technology Progress in Real-time Control of MHD Modes (FT/P2-20) | IAEA FEC 2008 | https://www-pub.iaea.org/MTCD/Meetings/FEC2008/ft_p2-20.pdf#page=7 | 2008 | yes, text search | saddle supplies first limited to 200 A, then 400 A |
| C12 | The reversed field pinch (Marrelli et al.), review | Nucl. Fusion 61, 023001 (copy at Wisconsin) | https://wippl.wisc.edu/pub_files/journal/Marelli1312.pdf#page=44 | 2021 | yes, text search | 4 x 48 coil matrix; RFX-mod2 |
| C13 | RFX-mod2 NEFERTARI paper | IAEA FEC 2025 papers site | https://conferences.iaea.org/event/392/papers/36080/files/13394-RFX-mod2_NEFERTARI_paper_final_v0.pdf#page=1 | 2025 (event) | yes, text search | saddle coil network kept in RFX-mod2 |
| C14 | CV of A. Maistrello | Consorzio RFX | https://www.igi.cnr.it/wp-content/uploads/2020/10/tesi_CV_Maistrello.pdf#page=1 | Sep 2020 | yes | a 400 kV substation supplies RFX |

| C15 | The RFX toroidal field winding design (Guarnieri, Stella), abstract | IEEE Trans. Magn.; abstract read through the OpenAlex API | https://doi.org/10.1109/20.11463 (record https://openalex.org/W2009530879) | 1988 | yes, abstract only | toroidal coil count, half coils, belts, joints. **Original RFX** |
| C16 | Current diffusion in the RFX magnetizing winding, abstract | IEEE Trans. Magn.; abstract read through the OpenAlex API | https://doi.org/10.1109/20.11534 (record https://openalex.org/W2073386241) | 1988 | yes, abstract only | air core, how it induces the plasma current |
| C17 | An active feedback recovery technique from disruption events (Zanca et al.) | arXiv 1503.00852 | https://arxiv.org/pdf/1503.00852#page=4 | 2015 | yes, full text | saddle coil radius, coil parameters, tokamak toroidal field |

### What the C5 files are

- **Licence: none.** The repository has no licence file and GitHub reports none. Use the numbers as cited facts; do not copy its files or code into the project.
- `matlab/data/geo/RFX_Geometria_Conduttori.mat` (2017): 60 **conductor-pack outlines** (polygon corners), not centres. 40 magnetising + 20 field shaping outlines. No version is named in the file. It is loaded by both the RFX-mod mesh script and the RFX-mod2 script, so the authors use the same poloidal coils for both machines.
- `matlab/data/geo/Nturns_RFX_64.mat` (2021): turns for 64 conductors = 40 magnetising, 16 field shaping, 8 saddle sections.
- `matlab/_routines_VI_axi_ver_1.02/AutoMESH_VI_ver_1.0/tmp_RFX.geo`: mesh outlines. It includes an inner vessel (0.475 / 0.505 m about R = 1.995 m), so it describes **RFX-mod**. Its magnetising coil outlines that were compared agree with the .mat file.
- `matlab/examples/equil_static/RFXmod2-like/RFX_mod2_geometry.mat` (2024): **RFX-mod2**: shell, vacuum-tight structure and the same coil outlines, plus 8 saddle conductor sections.
- These are inputs to an axisymmetric physics model. They are not engineering drawings, and the file has no toroidal field winding.

## 2. Values

### Active saddle coils

| quantity | value | source, page | what the source says | confidence / conflict |
|---|---|---|---|---|
| number | 192 = 48 toroidal x 4 poloidal [S] | C1 p1-2; also C2 p3, C6, C7, C12 p44 | 48 poloidal arrays of 4 equally spaced coils | high, many sources |
| coverage | whole torus surface [S] | C1 p1-2 | coils cover all of the shell's outer surface | high |
| span of one coil | 7.5 deg toroidal, 90 deg poloidal [D] | from C1 p2 | centres at multiples of pi/24 and pi/2 | high for pitch; winding width eats slightly into it |
| poloidal centres | 0, 90, 180, 270 deg [S] | C1 p2 | centre angles i x pi/2, i = 0 to 3 | high; C5 agrees, its toroidal legs sit at 45, 135, 225, 315 deg |
| minor radius | 0.581 m [S] | C1 p2 | radius given with the coil centre coordinates | high. C5 outlines give 0.5755 to 0.588 m, corners of a 12 x 24 mm box, faces 0.5755 and 0.5875 m, middle 0.5815 [D]. C17 p4 gives 0.5815 m; C8 p3 gives 0.5815 m for the structure carrying the coils. **Conflict:** C7 p1 says on the structure's outer surface at 0.6 m |
| conductor section | 12 mm radial x 24 mm wide [D] | C5 | outline corners of the RFX-mod2 sections | medium, model outline |
| turns | 60, copper [S] | C2 p3; C17 p31; C5 turns file | 60 copper turns | high, three sources |
| nominal / peak current | 400 A [S] | C2 p3 (nominal); C1 p3 Table I (peak) | same number, different label | high; first runs were limited to 200 A (C11 p7) |
| voltage | 650 V [S] | C1 p3 Table I; C2 p3 | rating | high |
| magnetomotive force | 24 kA-turn [S] | C1 p3 Table I | equals 60 x 400 A | high |
| field at plasma edge, dc | 50 mT [S] | C1 p3 Table I; C6 | rating at dc | **Conflict:** C2 p3 gives 40 mT for an n = 8 pattern; C7 p1 gives 46 mT at the vessel surface. Different places and patterns |
| field at 100 Hz | 3.5 mT [S] | C1 p3; C6 | rating at 100 Hz | **Conflict:** C2 p3 gives 1.3 mT, for n = 8 |
| power supply | one per coil; four-quadrant IGBT H-bridge, 10 kHz switching, response under 1 ms [S] | C1 p2-3; C2 p3 | each coil has its own amplifier | high |
| mounting | in the stainless steel toroidal support structure, outside the shell [S] | C2 p3; C1 p2-3 Fig. 2; C8 p3 | C2: housed inside the structure. C1: assembled on it | high. C5 puts them within the 0.555 to 0.600 m wall, consistent with recesses in it [D] |
| place relative to toroidal coils | poloidal legs directly beneath the toroidal field coils [S] | C2 p3 | states this directly | high; useful for the drawing |
| sensors | one saddle probe per coil on the vessel's outer surface (average radial field) + one pick-up coil per coil on the shell's inner surface (toroidal and poloidal field) [S] | C1 p2 | one pair per saddle coil | high |
| purpose | cancel error fields; control resistive wall modes and tearing modes [S] | C1 p1-2 | feedback on the radial field at the edge | high. Schemes: Selective Virtual Shell and Mode Control (C1 p4-6), Clean Mode Control (C11 p3-4, C8 p3) |

### Toroidal field winding

| quantity | value | source, page | what the source says | confidence / conflict |
|---|---|---|---|---|
| number | 48 coils [S] | C15 abstract | winding made of 48 coils, connectable in many series/parallel ways | high for original RFX. For RFX-mod, no opened text repeats the 48; keeping the same winding is inferred |
| coils per sector | 4 [D] | C15 with C1 p4 | 48 coils / 12 sectors | medium |
| toroidal pitch | 7.5 deg [D] | C15; agrees with C2 p3 | 360 / 48; matches the saddle coil pitch | high |
| construction | each coil is two identical halves connected by demountable joints at the midplane [S] | C15 abstract | demountable for maintenance | high for original RFX. There stainless steel belts took the expansion forces and kept the halves in grooves of an aluminium shell. RFX-mod removed that shell, so belts on RFX-mod are unconfirmed |
| field on axis in tokamak runs | 0.55 T, typical [S] | C17 p31 | on-axis toroidal field for RFX-mod tokamak shots | high; an operating value, **not** the maximum rating |
| sectors | 12, fed independently [S] | C1 p4; C2 p2 | winding split in 12; 12 separately fed groups | high |
| converters | 12 dc/ac, 3 kV and 6 kA, pulsed [S] | C9 | 0.5 s on per 10 min cycle | **not used on the page:** C9 now answers 401, so this could not be checked again |
| breakers | 14 static breakers, 4 kV and 16 kA [S] | C9 | rated 128 MA2s | not used, as above |
| position | outside the support structure and the saddle coils [S] | C2 p3 | saddle legs lie immediately under them | high |
| radial room | between r = 0.600 m and about r = 0.674 m on the outboard side [D] | C5 | structure outer radius; nearest corner of a field shaping coil | medium. This is a bound on the envelope, **not** a coil radius |
| shape | circular rings around the torus, with block-like joints near the midplane [F] | C6 drawing | drawing only | low for detail |

### Magnetising winding

| quantity | value | source, page | what the source says | confidence / conflict |
|---|---|---|---|---|
| coils | 40, potted in 17 blocks [S] | C3 | 40 coils impregnated in groups | high |
| turns | 200, copper [S] | C3 | total turns | high; the C5 turns file adds up to exactly 200 |
| flux | 15 Wb (= 15 Vs) stored [S] | C3 | design flux | high. A swing figure was not found |
| core | air core [S] | C16 abstract; C12 p5 | no iron; current is driven by a fast decay after slow charging | high |
| peak current | 50 kA per turn [S] | C3 | peak turn current | high; 10 MA-turn in total [D] |
| voltages | 700 V per turn; under 35 kV per sector; under 17.5 kV to earth [S] | C3 | peak and maximum values | high; 4 sectors of 50 turns x 700 V = 35 kV [D] |
| circuits | 4 sectors of 10 coils, 50 turns each [D] | C5 | circuit matrix in the RFX-mod2 input script (coils 1-10, 11-20, 21-30, 31-40) | medium |
| largest coils | over 8 m diameter, split in two halves [S] | C3 | demountable for transport and assembly | high; C5 outer edge R = 4.1435 m gives 8.29 m [D] |
| conductor | solid copper; innermost 24 coils have two parallel transposed conductors [S] | C3 | reduces current diffusion effects | high; C5 has exactly 24 coils at R < 1.7 m |
| insulation | polyimide and glass tapes with epoxy [S] | C3 | insulation system | high |

### Field shaping winding

| quantity | value | source, page | what the source says | confidence / conflict |
|---|---|---|---|---|
| coils | 16 = 8 up-down pairs [S for 16, D for pairs] | C4; C5 | 16 coils | high |
| turns | 24 copper turns each [S] | C4; C5 | per coil | high, two sources |
| peak current | 6.25 kA [S] | C4 | maximum current | high; 150 kA-turn per coil [D] |
| voltage to earth | 35 kV maximum [S] | C4 | maximum | high |
| largest diameter | 5.5 m [S] | C4 | diameters up to this value | high; C5 outer edge R = 2.735 m gives 5.47 m [D] |
| supports | 24 radial locations per coil; load about 40 kN/m [S] | C4 | normal operation | high |
| insulation | epoxy-impregnated fibreglass, polyimide tape in places [S] | C4 | insulation system | high |
| circuits | 8, one per up-down pair [D] | C5 | circuit matrix in the input script | medium |

### Power and RFX-mod2

| quantity | value | source, page | what the source says | confidence / conflict |
|---|---|---|---|---|
| grid link | a 400 kV substation supplies RFX [S] | C14 p1 | staff CV, responsible officer for it | medium: right fact, weak kind of source |
| saddle coils in RFX-mod2 | existing 48 x 4 independently fed network kept [S] | C13 p1 | new shell complements the existing network | high |
| structure in RFX-mod2 | support structure made vacuum tight, 150 sealed ports; Inconel vessel removed [S] | C10 | modification list | high |
| toroidal supply | upgrade of latency and inverter synchronisation proposed [S] | C8 p3 | aimed at m = 0 control | high as a plan |
| poloidal coils in RFX-mod2 | same outlines used in the model [D] | C5 | one coil file loaded for both | medium |

## 3. Coil positions

All poloidal field rows: centre and size calculated from the outline corners in C5 (`RFX_Geometria_Conduttori.mat`), in metres. Turns are from `Nturns_RFX_64.mat`. Each row is the upper coil; an identical coil sits at -Z.
Uncertainty: the file quotes 0.5 mm steps, but it is a physics model, so treat real hardware as unknown at the cm level. Coil names M1 to M20 and F1 to F8 are **labels made up here**, not official names.

### Magnetising winding (20 up-down pairs, 200 turns)

| label | file no. (up/down) | R | Z | width | height | turns each |
|---|---|---|---|---|---|---|
| M1 | 1/6 | 1.0830 | 0.0490 | 0.215 | 0.089 | 8 |
| M2 | 11/16 | 1.0830 | 0.1470 | 0.215 | 0.089 | 8 |
| M3 | 21/26 | 1.0830 | 0.2450 | 0.215 | 0.089 | 8 |
| M4 | 31/36 | 1.1870 | 0.3660 | 0.196 | 0.087 | 6 |
| M5 | 2/7 | 1.1870 | 0.4620 | 0.196 | 0.087 | 6 |
| M6 | 12/17 | 1.1870 | 0.5580 | 0.196 | 0.087 | 6 |
| M7 | 22/27 | 1.2440 | 0.6640 | 0.196 | 0.087 | 6 |
| M8 | 32/37 | 1.3120 | 0.7600 | 0.196 | 0.087 | 6 |
| M9 | 3/8 | 1.3770 | 0.8560 | 0.196 | 0.087 | 6 |
| M10 | 13/18 | 1.5190 | 1.0240 | 0.196 | 0.087 | 6 |
| M11 | 23/28 | 1.5190 | 1.1200 | 0.196 | 0.087 | 6 |
| M12 | 33/38 | 1.5190 | 1.2160 | 0.196 | 0.087 | 6 |
| M13 | 34/39 | 1.8550 | 1.2600 | 0.074 | 0.106 | 4 |
| M14 | 4/9 | 2.1450 | 1.2600 | 0.074 | 0.106 | 4 |
| M15 | 14/19 | 2.4000 | 1.2600 | 0.074 | 0.106 | 4 |
| M16 | 24/29 | 2.9500 | 1.2850 | 0.072 | 0.106 | 2 |
| M17 | 5/10 | 3.9650 | 1.2250 | 0.047 | 0.065 | 1 |
| M18 | 15/20 | 3.9650 | 1.3080 | 0.047 | 0.065 | 1 |
| M19 | 25/30 | 4.0710 | 1.2250 | 0.145 | 0.065 | 3 |
| M20 | 35/40 | 4.0710 | 1.3080 | 0.145 | 0.065 | 3 |

M17 to M20 sit side by side and look like one large ring at R about 4.04 m, above and below.

### Field shaping winding (8 up-down pairs, 24 turns per coil)

| label | file no. (up/down) | R | Z | width | height | note |
|---|---|---|---|---|---|---|
| F1 | 41+42 / 43+44 | 1.2125 | 0.1285 | 0.027 | 0.250 | two 10 mm layers at R 1.204 and 1.221, 7 mm apart |
| F2 | 45+46 / 47+48 | 1.3070 | 0.4775 | 0.027 | 0.250 | two 10 mm layers at R 1.2985 and 1.3155 |
| F3 | 49/50 | 1.5670 | 0.6440 | 0.070 | 0.088 | |
| F4 | 51/52 | 1.8550 | 0.7380 | 0.070 | 0.088 | |
| F5 | 53/54 | 2.1410 | 0.7160 | 0.070 | 0.088 | |
| F6 | 55/56 | 2.4130 | 0.6050 | 0.070 | 0.128 | stepped outline; bounding box given |
| F7 | 57/58 | 2.5940 | 0.4070 | 0.070 | 0.128 | stepped outline; bounding box given |
| F8 | 59/60 | 2.7000 | 0.1520 | 0.070 | 0.088 | |

### Saddle coils (192)

| item | value | how obtained |
|---|---|---|
| coil centre radius | r = 0.581 m | stated, C1 p2 |
| centres | poloidal 0, 90, 180, 270 deg; toroidal every 7.5 deg | stated as formulas, C1 p2 |
| toroidal legs | r = 0.5755 to 0.5875 m between the faces (0.588 m is a corner), about 2.4 deg wide each; two neighbouring coils' legs touch at 45, 135, 225, 315 deg | calculated from the 8 outlines in C5 (RFX-mod2 file) |
| leg centre in R,Z | (2.411, 0.411), (1.589, 0.411) and mirror images | centre of each double leg, C5 `tmp_RFX.geo` (RFX-mod) |

### Toroidal field winding

No R,Z or bore was found. For a drawing, keep it inside the bound in section 2 (0.600 to 0.674 m) and label it as **inferred**.

## 4. Layout from inside to outside

1. Plasma, first wall, vessel and thin copper shell (covered by the other research file).
2. **Steel support structure**, a hollow ring with outer radius 0.600 m in C5.
3. **Saddle coils**, sunk into that structure at r = 0.58 m. Each covers a quarter of the way round the short way and 1/48 of the way round the long way. Together they tile the torus.
4. **Toroidal field coils**: rings around the structure, lying right over the saddle coils' poloidal legs, fed in 12 groups.
5. **Field shaping coils**: 16 horizontal hoops wrapped closely around the outside of the toroidal coils, in 8 up-down pairs. The two innermost pairs are tall and thin, against the central column.
6. **Magnetising winding**: a thick stack around the central hole (R about 1.0 to 1.6 m) that flares outwards with height, then a few thin hoops above and below at Z about 1.26 m, then one large pair of rings at R about 4.04 m.

The coil outlines reach R = 4.14 m and Z = +/-1.34 m, so the winding envelope is about 8.3 m across and 2.7 m high [D]. This is not the overall machine size.

## 5. Gaps

Not found in any document that could be opened:

- **Toroidal field coils:** turns per coil, coil current, bore or minor radius, cross-section, conductor material, maximum design field. The 0.600 to 0.674 m envelope above is a bound, not a measurement.
- **Toroidal coils in RFX-mod itself:** the count of 48 comes from the 1988 design of the original RFX.
- **Flux swing** of the magnetising winding (only the 15 Wb design flux) and its **stored energy in MJ**.
- **Cooling** of any winding.
- **Power:** MVA drawn from the 400 kV grid, and ratings of the magnetising and field shaping converters. Only the toroidal and saddle supplies were found.
- **Mechanical supports** of the magnetising winding, how the 17 blocks are divided, and the **overall height, diameter and weight** of the machine.
- **RFX-mod2:** no source seen describes any change to the toroidal, magnetising or field shaping coils. That is absence of evidence, not proof that nothing changed.
- **Coil positions** have one source (C5). Two diameters, the turn totals and the count of innermost coils agree with C3 and C4, but no published R,Z table was found to check every row.
- **Minor disagreement inside C5:** the structure's inner radius is 0.533, 0.553 or 0.555 m depending on the file; the outer radius is 0.600 m in all.

### Sources that could not be used

- University of Padova theses (Casagrande, Soppelsa, Pizzimenti, Abate, Lunardon, Voltolina and others) and EPS papers at lac913.epfl.ch sit behind bot checks, which were not bypassed. The Casagrande and Voltolina theses are the best places to look for toroidal winding data: opening them in a normal browser should work.
- Full texts not opened: "The RFX magnet system" (1995, https://doi.org/10.1016/0920-3796(94)00281-b), "The power supply system of RFX" (1995, https://doi.org/10.1016/0920-3796(94)00282-c), "The design of 192 saddle coils for RFX" (2003, https://doi.org/10.1016/s0920-3796(03)00273-4). A university library login would probably fill most gaps above.
