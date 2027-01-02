// Circuit Codex — formula reference data
// Independent of DOMAINS (js/data.js): the navigation tree is what you tap
// through, this is what "Formula search" searches. An entry's `tool` field is
// matched against a DOMAINS tool name at render time (or its old name, or a
// name merged into it), so a card links straight to the real calculator.
// A card for a built tool takes its lines from that tool's own Formula
// section, so the two say the same thing; a card for a tool not built yet is
// a correct, sourced answer on its own.
//
// Deliberately not attempted here: anything empirical, graph-based, or a
// lookup table rather than a formula (marking codes, trace ampacity, IP
// ratings, package sizes, battery types, cable colours, constants). Giving
// those a fabricated "formula" would be worse than leaving them out.
const FORMULAS = [
  // ---- Passive ----
  {
    tool: "Resistor power",
    domain: "passive",
    formulas: ["P = V² / R = I² × R", "Vmax = √(P × R), or the V max if lower"],
    note: "The power a resistor turns to heat; pick a rating above it. Small chips also have a maximum working voltage.",
  },
  {
    tool: "E-series values",
    domain: "passive",
    formulas: ["Eᵢ = 10^(i / N), i = 0 … N − 1", "N = 6, 12, 24, 48, 96 or 192"],
    note: "Each series splits a decade into N equal ratio steps: E24 for ±5 % parts, E96 for ±1 %. E6 to E24 differ from the formula in eight places.",
  },
  {
    tool: "Series/parallel (R)",
    domain: "passive",
    formulas: ["Series: R = R1 + R2 + …", "Parallel: 1/R = 1/R1 + 1/R2 + …", "Two in parallel: R = R1 × R2 / (R1 + R2)"],
    note: "In parallel the total is always below the smallest: two equal resistors give half of one.",
  },
  {
    tool: "Voltage divider",
    domain: "passive",
    formulas: ["Vout = Vin × R2 / (R1 + R2)", "R1 = R2 × (Vin − Vout) / Vout", "R2 = R1 × Vout / (Vin − Vout)"],
    note: "R1 on top, R2 to ground. A load on Vout pulls it down, as if in parallel with R2.",
  },
  {
    tool: "Current divider",
    domain: "passive",
    formulas: ["I1 = Iin × R2 / (R1 + R2)", "I2 = Iin × R1 / (R1 + R2)"],
    note: "Parallel resistors share a current in inverse proportion: the smaller one carries more, so R2 appears in I1's formula.",
  },
  {
    tool: "Wheatstone bridge",
    domain: "passive",
    formulas: ["At balance: R1 / R2 = R3 / Rx", "Rx = R2 × R3 / R1"],
    note: "Two dividers on one supply: when the meter G between their midpoints reads zero, the ratio holds whatever the supply.",
  },
  {
    tool: "Delta-Y transform",
    domain: "passive",
    formulas: ["Ra = Rab·Rca / (Rab+Rbc+Rca)", "Rab = (Ra·Rb+Rb·Rc+Rc·Ra) / Rc"],
    note: "Δ → Y, then Y → Δ; the other legs follow by symmetry. A triangle (Δ) and a star (Y) of three resistors that behave the same between terminals A, B and C. It untangles bridges.",
  },
  {
    tool: "NTC/PTC thermistor",
    domain: "passive",
    formulas: ["NTC: R = R0 × e^(B × (1/T − 1/T0))", "NTC: T = 1 / (1/T0 + ln(R/R0) / B)", "PTC: R = R0 × (1 + α × (T − T0))"],
    note: "B-parameter equation, T and T0 in kelvin (°C + 273.15). R0 is the resistance at T0, usually 25 °C.",
  },
  {
    tool: "Series/parallel (C)",
    domain: "passive",
    formulas: ["Parallel: C = C1 + C2 + …", "Series: 1/C = 1/C1 + 1/C2 + …", "Two in series: C = C1 × C2 / (C1 + C2)"],
    note: "The opposite of resistors. In series the smallest capacitor takes the largest share of the voltage.",
  },
  {
    tool: "Sallen-Key filter",
    domain: "analog",
    formulas: ["f0 = 1 / (2π √(R1 R2 C1 C2))", "Q = √b / a", "a = ωc [C1 (R1 + R2) + (1 − K) R1 C2]", "b = ωc² R1 R2 C1 C2", "C2 ≥ C1 · 4b / a²  (K = 1)", "Equal parts: K = 3 − 1 / Q", "K = 1 + R4 / R3"],
    note: "Active low- and high-pass filters of order 2 to 8 from Sallen-Key stages, Butterworth, Bessel or Chebyshev: each stage's resistors (and C2) for a corner frequency and a capacitor, at unity gain or with equal parts and the gain setting the Q; or the f0, Q and response of one stage given by its parts. From TI's Op Amps for Everyone, chapter 16 (Kugelstadt), and TI's SLOA024 (Karki); the coefficients computed and checked against TI's tables.",
  },
  {
    tool: "RLC filter",
    domain: "analog",
    formulas: ["f0 = 1 / (2π √(L C))", "Q = √(L / C) / R = 1 / (2ζ)", "Low-pass: H = 1 / (1 − x² + j x / Q)", "x = f / f0;  BW = f0 / Q", "Peak = Q / √(1 − 1 / 4Q²)  (Q > 0.707)"],
    note: "A series R, L and C with the output across C (low-pass), L (high-pass), R (band-pass) or L and C (notch): the natural frequency, Q and damping ratio, the peak and the −3 dB point or the band edges, the ringing and overshoot of a step, the response; or R and C (or L) for a wanted f0 and Q. From Kuphaldt's Lessons in Electric Circuits (resonance, Q and bandwidth) and the definitions of the Wikipedia article on RLC circuits; the transfer functions and their peak and edges are derived.",
  },
  {
    tool: "LC filter",
    domain: "analog",
    formulas: ["f0 = 1 / (2π √(L C))", "Q = f0 / BW = X / R", "f1, f2 = √(f0² + BW² / 4) ∓ BW / 2", "Series LC: BW = R / (2π L)", "Parallel LC: BW = 1 / (2π R C)", "Coil: r = X / Qc, or Rp = Qc X", "Butterworth: g = 2 sin((2k − 1) π / 2n)", "Pass, in the line: L = g R / (2π BW)", "Pass, to ground: C = g / (2π BW R)"],
    note: "A band-pass or a notch from one inductor and one capacitor, in series or in parallel, in the line or across it, between a source and a load resistance: L and C for a centre frequency and a bandwidth, or the centre, bandwidth, edges and loaded Q of given parts, with the coil's own Q, the loss or the notch depth at f0, and the response; or a ladder of 2 to 5 resonators, Butterworth or Chebyshev, with every part and the load it needs. From Kuphaldt's Lessons in Electric Circuits (the four resonant filters, Q and bandwidth) and Steer's Microwave and RF Design (the prototypes and the band-pass and band-stop transformations); the exact edges and the designs with the coil's loss are derived.",
  },
  {
    tool: "LC filter (band-pass/notch)",
    domain: "analog",
    formulas: ["f0 = 1 / (2π √(L C))", "Q = f0 / BW = X / R", "f1, f2 = √(f0² + BW² / 4) ∓ BW / 2", "Series LC: BW = R / (2π L)", "Parallel LC: BW = 1 / (2π R C)", "Coil: r = X / Qc, or Rp = Qc X"],
    note: "A band-pass or a notch from one inductor and one capacitor, in series or in parallel, in the line or across it, between a source and a load resistance: L and C for a centre frequency and a bandwidth, or the centre, bandwidth, edges and loaded Q of given parts, with the coil's own Q, the loss or the notch depth at f0, and the response. From Kuphaldt's Lessons in Electric Circuits (the four resonant filters, Q and bandwidth); the exact edges and the designs with the coil's loss are derived.",
  },
  {
    tool: "Air-core coil (Wheeler)",
    domain: "passive",
    formulas: ["L = 0.03948 a² n² K / b  (µH, cm)", "ΔL = 0.01257 n a (A + B)", "L = a² n² / (9a + 10b)  (µH, in)", "L = a² n² / (8a + 11c)  (µH, in)", "L = 0.8 a² n² / (6a + 9b + 10c)", "A = ln(d / D) + 0.557", "R = l / (58 A)  (Ω, m, mm²)",
      "C = 4ε₀ b [1 + k (1 + εr) / 2] / (π cos²ψ)", "k = 0.717 D/b + 0.933 (D/b)^1.5 + 0.106 (D/b)²", "SRF = 1 / (2π √(L C))", "Q = 2π f L / R"],
    note: "The inductance of a single-layer coil from Nagaoka's coefficient K with the round-wire correction, Wheeler's quick formulas for a solenoid, a multilayer coil and a flat spiral, the turns that give a wanted inductance (single layer or in layers), and the wire: a gauge picker with the close-wound length or pitch, the wire's length and its DC resistance. The coil at radio frequency: its self-capacitance and self-resonance (SRF) in a circuit and standing free, and its Q with the skin and proximity effects, on air, a tube or a rod. From Wheeler's 1928 paper and the Bureau of Standards' Circular 74 (the formulas and tables read), NBS Handbook 100 for the wire, Medhurst's 1947 measurements (his tables read as printed) and Knight's 2016 analysis of them; the turns, the layer depth, the comparison with Wheeler and the way the proximity factor joins the skin effect are derived.",
  },
  {
    tool: "Toroid winding",
    domain: "passive",
    formulas: ["L = AL N²  (AL in nH)", "N = √(L / AL)", "H = 0.4π N I / le  (Oe, cm)", "%µi = 1 / (a + b H^c) + d", "B = L I / (N Ae)", "Bpk = V 10⁸ / (4.44 Ae N f)  (G)", "ΔT = (P / A)^0.833  (mW, cm²)", "fill = N (d / ID)²", "N1 = π (ID − d) / d", "MLT = 2(HT + (OD − ID) / 2) + 4d"],
    note: "The turns for a wanted inductance on an iron powder or ferrite toroid from its AL, the inductance of a number of turns, the wire (window fill, one-layer turns, length, DC resistance), the fall of inductance with a direct current, and the flux density, core loss and temperature rise from an AC voltage. From Micrometals' 2023 catalog (the core table, tolerances, equations and curve fits), Fair-Rite's catalog (the ferrite toroids), and Magnetics' catalog (the wire table, winding factor and temperature rise); the wire length and flux density are derived.",
  },
  {
    tool: "Transformer (turns ratio)",
    domain: "passive",
    formulas: ["Vp / Vs = Is / Ip = Np / Ns = a", "ZL' = a² ZL  (from the primary)", "N = V 10⁸ / (4.44 f Ae B)  sine", "N = V 10⁸ / (4 f Ae B)  square", "Regulation = (V0 − VL) / VL", "η = Pout / (Pout + Pcu + Pcore)"],
    note: "The turns ratio, secondary voltage and current and reflected impedance of a transformer, the turns for a core and a flux density (sine or square wave), and the regulation and efficiency under load. From Magnetics' ferrite transformer design guide (turns, regulation and efficiency) and the Micrometals catalog (the 4.44 equation), with the Transformer page of Wikipedia for the ideal identity and the equivalent circuit; the loaded circuit is derived.",
  },
  {
    tool: "Series/parallel (L)",
    domain: "passive",
    formulas: ["Series: L = L1 + L2 + …", "Parallel: 1/L = 1/L1 + 1/L2 + …"],
    note: "Like resistors, provided the coils' fields do not link: coupled coils add a mutual inductance.",
  },
  {
    tool: "RC time constant",
    domain: "passive",
    formulas: ["τ = R × C", "Charging: V(t) = Vs × (1 − e^(−t/τ))", "Discharging: V(t) = V0 × e^(−t/τ)"],
    note: "τ, the time constant: 63 % of the way after one τ, 99.3 % after five.",
  },
  {
    tool: "Capacitor energy",
    domain: "passive",
    formulas: ["E = ½ × C × V²", "Q = C × V"],
    note: "Twice the voltage stores four times the energy. Q is the charge, in coulombs.",
  },
  {
    tool: "RC filter",
    domain: "analog",
    formulas: ["fc = 1 / (2π × R × C)", "f(−3 dB, N poles) = fc × √(2^(1/N) − 1)"],
    note: "fc, the cutoff, is where the output is down to 70.7 %, −3 dB. One pole falls 20 dB per decade past it.",
  },
  {
    tool: "RL filter",
    domain: "analog",
    formulas: ["fc = R / (2π × L)", "f(−3 dB, N poles) = fc × √(2^(1/N) − 1)"],
    note: "An inductor in series blocks the highs (low-pass); to ground it shorts the lows (high-pass).",
  },

  // ---- Active ----
  {
    tool: "Diode forward voltage",
    domain: "active",
    formulas: ["V(R) = Vs − Vf", "I = (Vs − Vf) / R"],
    note: "Vf, the forward voltage, rises with current; silicon's 0.6 to 0.7 V holds at a few milliamps.",
  },
  {
    tool: "LED series resistor",
    domain: "active",
    formulas: ["R = (Vs − n·Vf) / I", "P = (Vs − n·Vf) × I"],
    note: "n LEDs in series under one resistor. The resistor, not the LED, sets the current.",
  },
  {
    tool: "BJT biasing",
    domain: "active",
    formulas: ["Vth = Vcc × R2 / (R1 + R2)", "Rth = R1 ∥ R2", "Ib = (Vth − Vbe) / (Rth + (β+1)·Re)", "Ic = β × Ib"],
    note: "β is hFE, the current gain. Voltage-divider bias: Re fixes the emitter current, so the operating point barely depends on hFE.",
  },
  {
    tool: "BJT as a switch",
    domain: "active",
    formulas: ["Ib = (Vin − Vbe) / Rb", "Ic(sat) = (Vcc − Vce,sat) / Rload", "Overdrive = hFE × Ib / Ic(sat)"],
    note: "Fully on needs more base current than the load asks for: an overdrive of 2 or more.",
  },
  {
    tool: "BJT currents",
    domain: "active",
    formulas: ["Ic = hFE × Ib", "Ie = Ib + Ic", "α = Ic / Ie = hFE / (hFE + 1)"],
    note: "hFE (β) is the DC current gain; α is just under 1.",
  },
  {
    tool: "MOSFET biasing",
    domain: "active",
    formulas: ["Vg = Vdd × R2 / (R1 + R2)", "Saturation: Id = k × (Vgs − Vth)²", "Vgs = Vg − Id × Rs"],
    note: "The square law above the threshold Vth; Rs pulls Vgs back as the current rises, so it settles.",
  },
  {
    tool: "MOSFET switching",
    domain: "active",
    formulas: ["I = Vdd / (Rload + Rds(on))", "Heat = I² × Rds(on)", "Rise = heat × RθJA"],
    note: "Rds(on) is guaranteed only at the gate voltage the datasheet names, not at the threshold Vgs(th).",
  },
  {
    tool: "Half-wave rectifier",
    domain: "active",
    formulas: ["Vp = Vac × √2", "Vdc ≈ (Vp − Vf) / π", "PIV = Vp"],
    note: "One diode, one pulse per cycle. PIV, the peak inverse voltage, is what the diode must block.",
  },
  {
    tool: "Bridge rectifier",
    domain: "active",
    formulas: ["Vp = Vac × √2", "Vdc ≈ 2 × (Vp − 2Vf) / π", "PIV = Vp per diode"],
    note: "Four diodes, two pulses per cycle; the current crosses two diodes, so two Vf are lost.",
  },
  {
    tool: "Center-tap rectifier",
    domain: "active",
    formulas: ["Vp = Vac (one half) × √2", "Vdc ≈ 2 × (Vp − Vf) / π", "PIV = 2Vp − Vf"],
    note: "Two diodes on a centre-tapped secondary: one Vf lost, but each diode blocks the whole secondary.",
  },
  {
    tool: "Rectifier ripple",
    domain: "active",
    formulas: ["Vpk = Vac × √2 − n·Vf", "Vr(p-p) ≈ Vpk / (fr × Rload × C)", "Vdc ≈ Vpk − Vr / 2"],
    note: "fr is the ripple frequency: the mains frequency for a half-wave, twice it for a bridge or centre tap.",
  },
  {
    tool: "AC phase control",
    domain: "power",
    formulas: ["Vrms = Vac × √((π − α + sin(2α)/2) / π)", "P = Vrms² / Rload"],
    note: "Firing a thyristor at angle α (radians here) in each half-cycle cuts the start of the wave: how dimmers work.",
  },
  {
    tool: "Inverting",
    domain: "analog",
    formulas: ["Gain = −Rf / Rin", "Zin = Rin", "Bandwidth = GBW / (1 + Rf / Rin)"],
    note: "The − input is a virtual ground, so Vin / Rin all flows on through Rf. The minus is the inversion.",
  },
  {
    tool: "Non-inverting",
    domain: "analog",
    formulas: ["Gain = 1 + Rf / R1", "Bandwidth = GBW / Gain"],
    note: "Never below 1, same way up; the input is the op-amp's own, megohms and up.",
  },
  {
    tool: "Buffer",
    domain: "analog",
    formulas: ["Vout = Vin", "Without it: Vin × RL / (Rs + RL)"],
    note: "Gain 1. It keeps a source's internal resistance Rs from dividing its voltage against the load RL.",
  },
  {
    tool: "Comparators",
    domain: "analog",
    formulas: ["Vref = V × R2 / (R1 + R2)", "Vout = −Vsat if Vin > Vref, else +Vsat"],
    note: "No feedback: the output sits at one of two levels. Hysteresis keeps a noisy input from chattering.",
  },
  {
    tool: "Integrator",
    domain: "analog",
    formulas: ["Vout(t) = −(1 / RC) × ∫ Vin dt", "Ramp = Vin / RC", "f₀ = 1 / (2π × RC)"],
    note: "The output is the running total of the input; a steady input makes a steady ramp, inverted.",
  },
  {
    tool: "Differentiator",
    domain: "analog",
    formulas: ["Vout = −RC × dVin/dt", "f₀ = 1 / (2π × RC)"],
    note: "The output follows the input's slope, not its level: a triangle in gives a square out.",
  },
  {
    tool: "Summing",
    domain: "analog",
    formulas: ["Vout = −Rf × (V1 / R1 + V2 / R2 + …)", "Weight of input k = −Rf / Rk"],
    note: "Each input's current meets at the virtual ground and flows on through Rf. Equal resistors give a plain sum.",
  },
  {
    tool: "Differential",
    domain: "analog",
    formulas: ["If R3 / R2 = Rf / R1:", "Vout = (Rf / R1) × (V2 − V1)", "CMRR = 20 × log₁₀(|Ad / Acm|)", "Worst CMRR, ±t: (1 + Rf/R1) / 4t"],
    note: "Amplifies the difference and rejects what both inputs share, only as well as the resistors match.",
  },
  {
    tool: "Photocell / LDR",
    domain: "active",
    formulas: ["R_LDR = R(10 lx) × (light / 10)^−γ", "Vout = Vcc × R / (R_LDR + R)"],
    note: "γ, from the datasheet, is how steeply the resistance falls with light. Most sensitive when R = R_LDR.",
  },
  {
    tool: "Optocoupler",
    domain: "active",
    formulas: ["Rin = (Vin − Vf) / If", "Ic available = If × CTR / 100", "Ic needed = (Vcc − Vce(sat)) / RL"],
    note: "CTR, the current transfer ratio, in %. Aim for twice the current needed.",
  },
  {
    tool: "Wavelength ↔ color",
    domain: "active",
    formulas: ["f = c / λ", "E = h × c / λ", "E (eV) = 1239.84 / λ (nm)"],
    note: "λ is the wavelength, h Planck's constant. The eye sees about 380 to 780 nm.",
  },

  // ---- Digital ----
  {
    tool: "Logic gates",
    domain: "digital",
    formulas: ["AND: Y = A · B · OR: Y = A + B", "XOR: Y = A ⊕ B", "NOT: Y = <span style=\"text-decoration:overline\">A</span> · NAND: Y = <span style=\"text-decoration:overline\">A · B</span>"],
    note: "In Boolean algebra · is AND, + is OR and a bar is NOT.",
  },
  {
    tool: "Flip-flops",
    domain: "digital",
    formulas: ["D: Q⁺ = D · T: Q⁺ = T ⊕ Q", "JK: Q⁺ = J · Q̄ + K̄ · Q", "SR: Q⁺ = S + R̄ · Q, S · R = 0"],
    note: "Q⁺ is the state after the clock's active edge. SR forbids S = R = 1; JK makes it toggle.",
  },
  {
    tool: "Multivibrators",
    domain: "digital",
    formulas: ["T1 = ln2 × R1 × C1, T2 = ln2 × R2 × C2", "f = 1 / (T1 + T2), Duty = T1 / (T1 + T2)"],
    note: "The two-transistor astable: each half lasts while one capacitor recharges.",
  },
  {
    tool: "555 timer",
    domain: "digital",
    formulas: ["t high = ln2 × (R1 + R2) × C", "t low = ln2 × R2 × C", "f ≈ 1.44 / ((R1 + 2R2) × C)", "Duty = (R1 + R2) / (R1 + 2R2)"],
    note: "Astable: C charges through R1 + R2 and discharges through R2, between ⅓ and ⅔ Vcc, so the duty is always above 50 %.",
  },
  {
    tool: "Number bases",
    domain: "digital",
    formulas: ["Value = Σ digit × baseⁿ", "Signed: −2ʷ⁻¹ … 2ʷ⁻¹ − 1"],
    note: "n counts from 0 at the right; w is the width in bits. One hex digit is 4 bits, one octal digit 3. Two's complement: a set top bit means bits − 2ʷ.",
  },
  {
    tool: "ASCII table",
    domain: "digital",
    formulas: ["Lower case = upper case + 0x20", "Digit value = code − 0x30", "Ctrl + key = key's code AND 0x1F"],
    note: "ASCII is a 7-bit code, 0 to 127; 0 to 31 and 127 are control characters.",
  },
  {
    tool: "PWM (duty cycle)",
    domain: "digital",
    formulas: ["D = Ton / T, T = 1 / f", "Average = Vlow + D × (Vhigh − Vlow)", "RMS = √(Vlow² × (1 − D) + Vhigh² × D)"],
    note: "D, the duty cycle, is the share of each period spent high.",
  },
  {
    tool: "Switch debounce",
    domain: "digital",
    formulas: ["Press = R2 · C · ln(Vcc / VT−)", "Release = (R1+R2) · C · −ln(1 − VT+/Vcc)"],
    note: "Into a Schmitt-trigger input, thresholds VT+ and VT−. Size each delay to the bounce time.",
  },
  {
    tool: "I2C pull-up resistor",
    domain: "digital",
    formulas: ["Rp min = (Vdd − V_OL) / I_OL", "Rp max = t_r / (0.8473 × Cb)"],
    note: "Per the I2C specification (UM10204): Rp min protects the driver, Rp max keeps the rise time t_r within the bus speed.",
  },
  {
    tool: "UART baud rate",
    domain: "digital",
    formulas: ["Divisor = Clock / (Oversample × Baud)", "Error = (Actual − Baud) / Baud"],
    note: "The divisor is rounded to a whole number, so the rate comes out a little off. 8N1 frames are 10 bits.",
  },
  {
    tool: "SPI clock & modes",
    domain: "digital",
    formulas: ["SCK = clock / divider", "Transfer = 8 × bytes / SCK", "Mode = 2 × CPOL + CPHA"],
    note: "The fastest SPI clock an STM32, AVR (Arduino) or RP2040 makes within a slave's limit, with the prescaler or registers to set, the transfer time, and a timing diagram of the chosen mode and its capture edge.",
  },
  {
    tool: "I2C bus timing",
    domain: "digital",
    formulas: ["fmax = 1 / (tLOW + tHIGH + tr + tf)", "tr = 0.8473 × Rp × Cb", "Address byte = 2 × address + R/W"],
    note: "Per the I2C specification (UM10204, table 11 and equation 3): the fastest SCL a bus's rise and fall times allow in each mode, the rise-time check, transfer times at nine clocks a byte, and the address byte with the reserved addresses.",
  },
  {
    tool: "Crystal load",
    domain: "digital",
    formulas: ["Load = CL1 × CL2 / (CL1 + CL2) + Stray", "CL1 = CL2 = 2 × (CL − Stray)"],
    note: "CL, the crystal's load capacitance, is on its datasheet. Stray is the board's; ST's AN2867 assumes 5 pF in its example.",
  },
  {
    tool: "Oscillator stability",
    domain: "digital",
    formulas: ["Worst case = offset ± (Tol + Temp + Age)", "Hz = ppm × f / 10⁶", "Per day = ppm × 86.4 ms"],
    note: "Tolerance, temperature stability and ageing are ± limits and add; pulling and a fork's parabola shift the window.",
  },
  {
    tool: "PLL settings",
    domain: "digital",
    formulas: ["PFD = Input / M", "VCO = PFD × N", "Out = VCO / P"],
    note: "M, N and P are the PLL's dividers; the PFD and VCO frequencies must stay in the datasheet's ranges.",
  },
  {
    tool: "ADC resolution",
    domain: "digital",
    formulas: ["LSB = VREF / 2ᴺ", "Code = round(Vin / LSB)"],
    note: "N is the resolution in bits. The rounding error is never more than half an LSB.",
  },
  {
    tool: "DAC resolution",
    domain: "digital",
    formulas: ["LSB = VREF × Gain / 2ᴺ", "Vout = Code × LSB"],
    note: "The top code stops one LSB under VREF. The SAMD21 and ESP32 datasheets divide by 2ᴺ − 1 instead, so their top code is VREF itself.",
  },
  {
    tool: "SNR estimation",
    domain: "digital",
    formulas: ["SNR = 6.02N + 1.76 dB", "ENOB = (SINAD − 1.76) / 6.02", "SNR(jitter) = −20 log(2π × fin × tj)"],
    note: "The ideal SNR of an N-bit ADC, for a full-scale sine over dc to fs/2. ENOB turns a datasheet's measured SINAD back into bits.",
  },

  // ---- RF ----
  {
    tool: "Path loss",
    domain: "rf",
    formulas: ["FSPL = 20 log (4π d / λ)", "= 32.45 + 20 log f(MHz) + 20 log d(km)", "Prx = Ptx + Gt − Lt − PL + Gr − Lr", "PL(d) = FSPL(1 m) + 10 γ log (d / 1 m)", "E = √(30 · EIRP) / d  (V/m; W, m)", "range = 10^((PLmax − FSPL1m) / 10γ) m"],
    note: "ITU-R P.525 (version 3 read) for the free-space loss between isotropic antennas, which rounds the constant to 32.4, and the field of an e.i.r.p.; link budget and log-distance model as Wikipedia gives them. γ is 2 in free space.",
  },
  {
    tool: "Fresnel zone",
    domain: "rf",
    formulas: ["r = √(n λ d1 d2 / d), d = d1 + d2", "= 547.5 √(n d1 d2 / (f d)) m (MHz, km)", "bulge = d1 d2 / (2 k a), a = 6371 km", "clearance = line − (top + bulge)", "ν = −√2 × clearance / r1", "J = 6.9 + 20 log (√((ν−0.1)²+1) + ν−0.1)"],
    note: "ITU-R P.526-15 (read): keep 60 % of the first zone clear; J is the loss of a thin obstacle (knife-edge), nil from 55.2 % of r1. k = 4/3 is the usual allowance for the atmosphere bending rays.",
  },
  {
    tool: "Beamwidth & gain",
    domain: "rf",
    formulas: ["G = η (π D / λ)²", "G dBi = 20 log (D / λ) + 7.7 (ITU)", "θ = k λ / D, k ≈ 70°", "G dBi ≈ 44.5 − 20 log θ (ITU)", "Sector: G = 10 log (31000 / (θH θV))", "Omni: D = 107.64 e^(θ²/36400) / θ", "Ae = G λ² / 4π, far field 2 D² / λ"],
    note: "ITU-R F.699-9 (read) for the dish rules, which match η = 60 %; ITU-R F.1336-5 (read) for sector and omnidirectional antennas; aperture relations from NRAO's Essential Radio Astronomy ch. 3 and Wikipedia. θ is the −3 dB beamwidth in degrees.",
  },
  {
    tool: "Smith chart matching",
    domain: "rf",
    formulas: ["Γ = (Z − Z0) / (Z + Z0)", "VSWR = (1 + |Γ|) / (1 − |Γ|)", "L-match: x = −X ± √(R (Z0 − R))", "then b = (X + x) / (R Z0), Q = |X + x| / R", "Stub: (b² + g² − g) t² − 2 b t + 1 − g = 0", "d = atan (t) / 2π wavelengths, t = tan βd", "λ/4: ZT = √(Z0 R), R = Z0 S or Z0 / S"],
    note: "Load Z = R + jX on a line Z0; z = Z / Z0, g + jb = 1 / z. Derived and checked against Steer's L-match examples and the Pozar-based slides' stub examples (read).",
  },
  {
    tool: "IF calculator",
    domain: "rf",
    formulas: ["IF = |RF − LO|", "LO = RF ± IF, + for the LO above", "image = RF ± 2 IF = 2 LO − RF", "half-IF response = (RF + LO) / 2", "response: f = (n LO ± IF) / m", "tuning ratio = LO max / LO min"],
    note: "High-side injection puts the LO above the RF, low-side below it; the image is the other input that gives the same IF. Checked against the worked FM, AM and dual-conversion examples of Long's UCSB receiver lectures and Wikipedia's superheterodyne article, and the half-IF case of a Microwaves & RF article (all read).",
  },
  {
    tool: "Image frequency",
    domain: "rf",
    formulas: ["image = RF ± 2 IF", "ρ = f_image / f_RF − f_RF / f_image", "n tuned circuits: n × 10 log (1 + (Q ρ)²) dB", "n-pole Butterworth: 10 log (1 + (Q ρ)^(2n)) dB", "least IF = (band + guard) / 2", "IRR = (1 + g² + 2g cos φ) / (1 + g² − 2g cos φ)"],
    note: "The image is the second input that comes out at the same IF; a filter's loaded Q sets how far down it is, and the IF can be chosen to keep it out of the band. Checked against Wikipedia's image-rejection formulas, Cornell's FM example (IF = 20/2 + 0.7 = 10.7 MHz) and the RF design tools page's 6° ≈ 25 dB (all read).",
  },
  {
    tool: "Microwave bands",
    domain: "rf",
    formulas: ["ITU band N: 0.3 × 10ᴺ < f ≤ 3 × 10ᴺ Hz", "letter band: lower edge ≤ f ≤ upper edge", "λ = c / f", "TE10 cut-off: fc = c / (2 a)", "one mode: fc < f < 2 fc", "nominal range ≈ 1.25 fc to 1.9 fc"],
    note: "Which ITU number, IEEE or NATO letter, ISM band and standard waveguide a frequency falls in. ITU bands and ISM bands checked against the ITU Radio Regulations (2020), waveguide sizes against Spinner's IEC/EIA cross reference and Precision mmW's chart (all read); the IEEE and NATO letters are secondary copies.",
  },
  {
    tool: "Amateur radio bands",
    domain: "rf",
    formulas: ["λ = c / f", "in a band: lower edge ≤ f ≤ upper edge", "channel: centre ± width / 2", "band name ≈ λ at its middle"],
    note: "Which amateur band a frequency is in, and what Canada, the United States and the three ITU Regions allow there. Canada and the Regions from ISED's RBR-4 (Issue 3, 2022), the United States from 47 CFR 97.301 and 97.303 (Amateur Extra class); the ITU table was cross-checked only in part (see the manual).",
  },
  {
    tool: "Balun",
    domain: "rf",
    formulas: ["Z2 = n² Z1, n = N2 / N1", "VSWR = max(Z, Zu) / min(Z, Zu)", "Guanella 1:n²: Z0 = RL / n", "Ruthroff 1:4: Z0 = √(Rs RL)", "half-wave line: l = c VF / (2 f)", "CMRR = |S21 − S31| / |S21 + S31|"],
    note: "The impedance ratio and turns ratio of a balun, the line impedance of Guanella's and Ruthroff's transmission-line types, the length of a half-wave coax balun, and the CMRR from the amplitude and phase imbalance or the S-parameters. From Marki's and Mini-Circuits' application notes and Arar's articles (read); the Marki CMRR figure reads 2 to 3 dB under the formula (see the manual).",
  },
  {
    tool: "Common mode choke",
    domain: "rf",
    formulas: ["A = An − LQP + m", "fc = f · 10^(−A / 40)", "CY = 1 / (8π² LN fc²)", "CX = 1 / (8π² LS fc²)", "Ilk = 2π fR UR CY", "fres = 1 / (2π √(L C))"],
    note: "The Y- and X-capacitors of a mains EMC filter built round a common-mode choke, from the attenuation needed at a harmonic, and the impedance and resonance of a choke from its inductance and winding capacitance. From Schaffner's RB choke application note (its worked example is reproduced), Arar's article and Omicron Lab's note (read); the insertion loss of a series impedance is derived.",
  },
  {
    tool: "SAW filter",
    domain: "rf",
    formulas: ["f0 = v / λ (λ = IDT period)", "CT = w N (1 + εr) ε0", "Ga = 8 k² f0 N CT", "k² > (π / 4) (Δf / f0)²", "TTE ≈ 2 IL + 6 dB", "fs = 1 / (2π √(Lm Cm))", "fp = fs √(1 + Cm / C0)", "fL = fs √(1 + Cm / (C0 + CL))"],
    note: "The period, bandwidth, capacitance and tuning coil of a SAW filter's transducers, the echoes between two of them, the drift with temperature, and the equivalent circuit of a SAW resonator. From IEC 60862-2 (the standard's text and tables, read) with the COMSOL and arXiv notes on the Butterworth-Van Dyke circuit; the loss of tuned transducers, the coil and the load resonance are derived.",
  },
  {
    tool: "RF diode types",
    domain: "rf",
    formulas: ["IL = 20 log(1 + RS / 2Z0), series", "Iso = 20 log(1 + Z0 / 2RS), shunt", "IL = 10 log(1 + (π f C Z0)²), shunt", "C = C0 / (V/Φ + 1)^γ", "Q = 1 / (2π f RS C)", "Tcc = K γ / (V + Φ)", "RV = 0.026 / (IS + IB)", "γ = 0.02 RV / (1 + ω²C²RS RV)"],
    note: "What the diodes of RF work do, and the numbers of three: a PIN diode as a switch or attenuator, a varactor as a tuning capacitor, a Schottky diode as a detector. From Skyworks' notes on PIN and varactor diodes and HP's on Schottky detectors (equations read on the printed pages), with the 1969 Electronics World article; the families without a formula are described from Electronics Notes.",
  },
  {
    tool: "Radio wavelength",
    domain: "rf",
    formulas: ["λ = c / f", "T = 1 / f"],
    note: "c = 299 792 458 m/s. In a cable or a trace, multiply λ by the velocity factor.",
  },
  {
    tool: "Antenna length",
    domain: "rf",
    formulas: ["Half wave: L = k × c / (2f)", "f in MHz: 142.5 / f m, 468 / f ft", "Quarter wave: L = k × c / (4f)", "Long wire: L = c × (N − 0.05) / (2f)"],
    note: "f in MHz for the short forms. k ≈ 0.95 between 3 and 50 MHz (FM 24-18): the end effect makes the wire seem longer than it is. Trim it on the air.",
  },

  {
    tool: "Asymmetric stripline",
    domain: "pcb",
    formulas: ["S = C / ε0 = Σ ε (Δφ)² over the grid", "Z0 = η0 / (√εr × S)"],
    note: "A field solver. For comparison, Wadell's formulas: Robrish's (±2 % for 0.2 < c/b < 0.8) and Hogan's, which IPC-2141A reprints.",
  },
  {
    tool: "Edge-coupled stripline",
    domain: "pcb",
    formulas: ["1/Zo = 1/Z(t) + (Cf(t)/Cf(0)) (1/Zo,0 − 1/Z0)", "Zdiff = 2 Zo / √εr"],
    note: "The tool's big result is a field solver; this IPC-2141A form ([4-42], s/t ≥ 5, sign corrected) is 1 to 3.6 % high against it. In air; Z0, Zo,0 Cohn's paper-thin strip alone and in the pair, Cf the edge fringing [4-44].",
  },
  {
    tool: "Edge-coupled asym stripline",
    domain: "pcb",
    formulas: ["S = C / ε0 = Σ ε (Δφ)² over the grid", "Zodd = η0 / (√εr × S),  Zdiff = 2 Zodd", "Estimate: 2/Zo = 1/Zo,a + 1/Zo,b", "Zo,a, Zo,b: planes 2h1 + t, 2h2 + t apart"],
    note: "A field solver; no formula is published for an off-centre pair. The estimate takes it as two halves in parallel, Edge-coupled stripline's IPC-2141A pair between planes 2h1 + t and 2h2 + t apart: 1.5 to 5 % high.",
  },
  {
    tool: "Broadside-coupled stripline",
    domain: "pcb",
    formulas: ["Zo,thin = 295.9/√εr × (s/b) / tanh⁻¹(k)", "1/Zo = 1/Zo,thin(b − 2t) + ΔY,  Zdiff = 2 Zo"],
    note: "The tool's big result is a field solver; this copper method is within −1.0 to −0.3 % of it in the examples. k from w/b (IPC-2141A [4-46]–[4-48], paper-thin, constant corrected); ΔY the copper's edges, from two half-striplines in parallel.",
  },
  {
    tool: "Coplanar waveguide",
    domain: "pcb",
    formulas: ["k = a/b,   k1 = tanh(πa/4h) / tanh(πb/4h)", "Z0 = 60π/√εeff / (K(k)/K(k') + K(k1)/K(k1'))", "r = K(k')K(k1) / (K(k)K(k1'))", "εeff = (1 + εr r) / (1 + r)"],
    note: "Grounded CPW, paper-thin (Wadell §3.4.3): a the trace's width, b between the grounds' edges, h the dielectric, K the complete elliptic integral. The tool's big result is a field solver; 1 oz copper lowers Z0 7 to 10 % below this.",
  },
  {
    tool: "Broadside-coupled, no plane",
    domain: "pcb",
    formulas: ["a = w/2,  b = h/2,  wide strips (a/b > 1):", "Z0 = η0/√εr / (a/b + ln4/π + …)", "narrow: Z0 = η0/(π√((εr+1)/2)) (ln(4b/a) + …)"],
    note: "Wheeler's paper-thin formulas (Wadell §3.3.5; the narrow form's factor corrected from √εr). The tool's big result is a field solver: twice a microstrip on h/2; 1 oz copper lowers Zdiff 3 to 9 % below these.",
  },
  {
    tool: "Edge-coupled coplanar",
    domain: "pcb",
    formulas: ["S = C / ε0 = Σ ε (Δφ)² over the grid", "Zodd = η0 / √(S × S_air),  Zdiff = 2 Zodd"],
    note: "A field solver: the pair at ±1 V between its side grounds (and the plane below, if any). Wadell lists the structure, but his formulas are incomplete as printed.",
  },
  {
    tool: "Power divider",
    domain: "rf",
    formulas: ["resistive: R = Z0 (M − 1) / (M + 1)", "loss = isolation = 20 log M", "Wilkinson: Z1 = Z0 √N, R = Z0 each", "unequal: K² = P3 / P2", "Z02 = Z0 √(K (1 + K²))", "Z03 = Z0 √((1 + K²) / K³)", "R = Z0 (K + 1/K)", "Z04 = Z0 √K,  Z05 = Z0 / √K"],
    note: "Resistive: Marki Microwave application note; Wilkinson N-way: Maloratsky and London (2003); unequal split derived and checked by an S-parameter solver (Pozar, Microwave Engineering, 7.3). M outputs; N arms.",
  },
  {
    tool: "Intercept point",
    domain: "rf",
    formulas: ["OIP3 = P + (P − IM3) / 2,  IIP3 = OIP3 − G", "IM3 = 3 P − 2 OIP3", "OP1dB ≈ OIP3 − 10.6 dB,  IP1dB ≈ IIP3 − 9.6 dB", "1/OIP3 = Σ 1 / (OIP3,k × gains after k)", "SFDR = 2/3 × (IIP3 − noise floor)"],
    note: "Keysight AN 1408-17 and 1408-9 for the two-tone formulas; P1dB 9.6 dB below the intercept is for an ideal cubic nonlinearity (real amplifiers 10 to 15 dB). Chain: the in-phase (worst-case) sum.",
  },
  {
    tool: "Intermodulation",
    domain: "rf",
    formulas: ["products: n f1 + m f2,  order |n| + |m|", "third order: 2f1 − f2,  2f2 − f1", "fifth order: 3f1 − 2f2,  3f2 − 2f1", "product on f0: f2 = 2 f1 − f0", "or f2 = (f1 + f0) / 2", "IM3 (dBm) = 2 P1 + P2 − 2 IIP3"],
    note: "Keysight AN 1408-17 and 1408-9. The partner of an interferer that puts a product on a channel is the same equation solved for f2.",
  },
  {
    tool: "RF cascade",
    domain: "rf",
    formulas: ["F = F1 + (F2 − 1)/G1 + (F3 − 1)/(G1 G2) + …", "NF = 10 log F,  Te = 290 K × (F − 1)", "1/OP(k) = 1/OP,k + 1/(OP(k−1) × Gk)", "OP1dB = IP1dB + G − 1 dB", "Noise floor = −174 dBm/Hz + 10 log B + NF"],
    note: "Friis, from Rohde & Schwarz 1SL378; a loss's noise figure is its loss. The P1dB cascade is the reciprocal sum used for intercept points, an estimate.",
  },
  {
    tool: "Attenuator",
    domain: "rf",
    formulas: ["N = Vin / Vout = 10^(A / 20)", "T:  R1 = Z0 (N − 1) / (N + 1)", "    R2 = 2 N Z0 / (N² − 1)", "Pi: R3 = Z0 (N + 1) / (N − 1)", "    R4 = Z0 (N² − 1) / (2 N)", "Bridged T: R0 = Z0, Rb = Z0 (N − 1),", "    Rs = Z0 / (N − 1)"],
    note: "Ian Poole (Electronics Notes) and Kuphaldt for the T and Pi pads; the bridged T is derived and checked by circuit analysis. Not more than about 20 dB per section.",
  },
  {
    tool: "Coax cable standards",
    domain: "rf",
    formulas: ["loss = dB per 100 ft × feet / 100", "between sheet points: log-log", "α ≈ K1 √f + K2 f  (dB/100 ft)", "Pout = Pin × 10^(−loss / 10)", "VP = 1 / √εr,  C = 1 / (Z0 VP c)", "delay = length / (VP c)"],
    note: "Loss from the makers' sheets (Pasternack's RG types, Times Microwave's LMR as Fairview prints them), read between their figures; the RG types against the MIL-DTL-17 (M17) table.",
  },
  {
    tool: "Velocity factor",
    domain: "rf",
    formulas: ["VF = v / c = 1 / √εr", "λg = VF × c / f", "quarter wave: l = λg / 4", "measured: VF = l / (c t) = 4 l f / c"],
    note: "Wadell §2.8.3: a shorted line's impedance peaks at l = λg/4. Belden's sheets give 66 % for solid PE, 70 % PTFE, 82 % foam PE.",
  },
  {
    tool: "Skin depth",
    domain: "rf",
    formulas: ["δ = √(ρ / (π f μ0 μr))", "Rs = ρ / δ = √(π f μ ρ)", "Rac / Rdc ≈ r / (2δ) + 1/4  (r ≫ δ)", "δ = t at f = ρ / (π μ t²)"],
    note: "δ: where the current density has fallen to 1/e (Wadell §2.7.1); copper 66 µm at 1 MHz. The round-wire ratio is the exact Bessel solution.",
  },
  {
    tool: "Coax impedance",
    domain: "rf",
    formulas: ["Z0 = η0 / (2π √εr) × ln(D / d)", "C = 2π ε0 εr / ln(D / d)", "L = μ0/(2π) × ln(D / d)", "TE11 from λ ≈ π (D + d) / 2", "α ≈ Rs (1/πd + 1/πD) / (2 Z0)"],
    note: "Wadell §3.2.1 (exact for a uniform line) and §2.7.1 for the loss of smooth copper; Belden's cables listed with their own figures.",
  },
  {
    tool: "VSWR / Return loss",
    domain: "rf",
    formulas: ["Γ = (Z − Z0) / (Z + Z0)", "VSWR = (1 + |Γ|) / (1 − |Γ|)", "RL = −20 log |Γ|", "ML = −10 log (1 − |Γ|²)", "P reflected = |Γ|² × P forward"],
    note: "Keysight AN 1449-3 and 5965-7707EN. Mismatch loss for a source matched to the line (Γg = 0).",
  },
  {
    tool: "Propagation delay",
    domain: "pcb",
    formulas: ["t = l √εeff / c,   1/c = 33.356 ps/cm", "skew = Δl √εeff / c", "edge = tr × c / √εeff", "long beyond l = tr c / (6 √εeff)"],
    note: "εeff is εr in a stripline, the field solver's in a microstrip. Electrically long at a delay of tr/6: Olney's 1 inch per ns of rise time in FR-4.",
  },
  {
    tool: "Crosstalk",
    domain: "pcb",
    formulas: ["NEXT = ¼ (Lm/L + Cm/C) × min(1, 2T/tr)", "FEXT = −(l / 2tr) (Lm/ζ − ζ Cm)", "T = l √(L C),   ζ = √(L / C)", "Sine: near = V_in,e − V_in,o", "far = V_end,e − V_end,o"],
    note: "Shlepnev's step coefficients (Signal Integrity Journal, 2025) for two equal traces; L, Lm, C, Cm per length from the pair's even and odd modes, by the field solver. In stripline FEXT is 0. For a sine, each mode is solved as one line with R = ζ at both ends.",
  },
  {
    tool: "Edge-coupled embedded",
    domain: "pcb",
    formulas: ["S = C / ε0 = Σ ε (Δφ)² over the grid", "Zodd = η0 / √(S × S_air),  Zdiff = 2 Zodd"],
    note: "A field solver: Laplace's equation for the potential φ on a grid over the cross-section, odd mode (traces at ±1 V); the common mode is Zeven / 2.",
  },
  {
    tool: "Embedded microstrip",
    domain: "pcb",
    formulas: ["k = e^(−2b/h1),   b = H2 − h1", "Z0,emb = Z0 / √(k + (εr / εr,eff)(1 − k))"],
    note: "The tool's big result is a field solver; this IPC-2141A blend ([4-7], [4-8]) is within −1.1 to +1.3 % of it. Z0 and εr,eff are the uncovered microstrip's, h1 the dielectric under the trace, H2 the plane to the top of the cover.",
  },
  {
    tool: "Edge-coupled microstrip",
    domain: "pcb",
    formulas: ["Zo = Z0 √(εeff/εeff,o) / (1 − Z0/η0 √εeff Q10)", "Zdiff = 2 Zo"],
    note: "The tool's big result is a field solver; this IPC-2141A pair formula ([4-24]–[4-41], copper by widening w to w') is within +0.5 to +2.5 % of it in the examples. AN-905's 2 Z0 (1 − 0.48 e^(−0.96 s/h)) is the simpler estimate.",
  },
  {
    tool: "Stripline",
    domain: "pcb",
    formulas: ["x = 16h / (π w'),   y = x (x + √(x² + 6.27)) / 2", "Z0 = 30 / √εr × ln(1 + y)", "Td = 33.36 √εr ps/cm"],
    note: "The tool's big result is a field solver; Wheeler's formula (1978) is within 0.01 % of it for a strip narrower than the spacing. h the dielectric on each side of the strip, w' its width corrected for the copper's thickness (Hafner et al. 2014).",
  },
  {
    tool: "Microstrip",
    domain: "pcb",
    formulas: ["x = 4h / w',   a = (14 + 8/εr) / 11", "b = √(a² x² + π² (1 + 1/εr) / 2)", "Z0 = 60 / √(2εr + 2) × ln(1 + x (a x + b))"],
    note: "The tool's big result is a field solver; Wadell's equations are within 0.3 % of it in the cases checked. w' is the width w corrected for the copper's thickness t, h the dielectric to the ground plane. The older IPC formula, 87/√(εr + 1.41) × ln(5.98h / (0.8w + t)), holds for w ≤ 2h.",
  },

  // ---- Power ----
  {
    tool: "SMPS flyback basics",
    domain: "power",
    formulas: ["N = Vin(min) dmax / ((Vout + Vd)(1 − dmax))", "Vds = Vin(max) + N (Vout + Vd)", "L = Vin(min)² d² η / (2 fs Pout(min))", "Cout = Iout × d / (fs × ΔVout)"],
    note: "N = Np/Ns, the turns ratio. Continuous conduction (CCM); Pout(min) is where it leaves CCM, 20 to 30 % of full load (TI SSZTCY0, J. Betten).",
  },
  {
    tool: "DC/DC boost converter",
    domain: "power",
    formulas: ["D = 1 − Vin × η / Vout", "L = Vin (Vout − Vin) / (ΔIL × fs × Vout)", "Ipeak = Iout / (1 − D) + ΔIL / 2", "Cout = Iout × D / (fs × ΔV)"],
    note: "Vin the lowest input, η the efficiency, fs the switching frequency, ΔIL the inductor ripple, 10 to 40 % of the inductor current Iout / (1 − D) (TI SLVA372).",
  },
  {
    tool: "DC/DC buck converter",
    domain: "power",
    formulas: ["D = Vout / (Vin × η)", "L = Vout (Vin − Vout) / (ΔIL × fs × Vin)", "ΔIL = (Vin − Vout) × D / (fs × L)", "Cout = ΔIL / (8 fs ΔV)"],
    note: "Vin the highest input, η the efficiency, fs the switching frequency, ΔIL the inductor ripple, 20 to 40 % of Iout (TI SLVA477).",
  },
  {
    tool: "Battery runtime",
    domain: "power",
    formulas: ["Runtime = Capacity × Usable % / I"],
    note: "Runtime in h, capacity in Ah, the load current I in A. Constant current; real cells give less at high rates and below their cutoff voltage.",
  },
  {
    tool: "Battery C-rate",
    domain: "power",
    formulas: ["Current (A) = C-rate × Capacity (Ah)", "Time (h) = 1 / C-rate"],
    note: "1C moves the full rated capacity in one hour: a 2000 mAh cell at 1C draws 2 A.",
  },
  {
    tool: "Internal resistance",
    domain: "power",
    formulas: ["R = (V1 − V2) / (I2 − I1)", "V = Voc − I × R"],
    note: "Energizer's dual pulse: a light drain, then a heavier pulse. The resistance rises as the cell discharges and in the cold.",
  },
  {
    tool: "Zener regulation",
    domain: "power",
    formulas: ["Rs ≤ (Vin min − Vz max) / (IL max + Iz min)", "Rs ≥ (Vin max − Vz min) / (Iz max + IL min)", "Pz = Vz × Iz"],
    note: "Iz min: the knee current (IZT2 on Vishay sheets); Iz max: IZM or P / Vz. Kuphaldt, Lessons vol. III ch. 3.",
  },
  {
    tool: "Zener + transistor",
    domain: "power",
    formulas: ["Vout = Vz − VBE", "IB = IL / (hFE + 1)", "P = (Vin − Vout) × IL"],
    note: "Emitter follower: the zener only feeds the base. Kuphaldt, Lessons vol. III ch. 4.",
  },
  {
    tool: "Linear regulator",
    domain: "power",
    formulas: ["Vout = Vref (1 + R2/R1) + Iadj·R2", "P = (Vin − Vout) × I + Vin × Iq", "Tj = Ta + P × RθJA"],
    note: "LM317: Vref 1.25 V, Iadj ≈ 50 µA, R1 from OUT to ADJ (TI datasheet, eq. 2). Every volt dropped becomes heat; Iq is a fixed part's own current to ground.",
  },
  {
    tool: "Inrush limiter (NTC)",
    domain: "power",
    formulas: ["R cold ≥ Vpeak / I inrush", "E = ½ × C × Vpeak²"],
    note: "Vpeak = √2 × highest line voltage (Eaton ELX1247). The NTC's energy rating must exceed E.",
  },
  {
    tool: "Constant current",
    domain: "power",
    formulas: ["I = Vref / R + Iadj", "Vload max = Vin min − Vref − headroom"],
    note: "R from OUT to ADJ, the load after it (TI LM317 SLVS044Z §8.3.7: 1.25 V ÷ 24 Ω, VI > VBAT + 4.25 V).",
  },
  {
    tool: "DC/DC buck converter",
    domain: "power",
    formulas: ["Vout = D × Vin"],
    note: "Ideal, continuous conduction; D is the duty cycle as a fraction, 0 to 1. Real converters lose a few per cent.",
  },
  {
    tool: "DC/DC boost converter",
    domain: "power",
    formulas: ["Vout = Vin / (1 − D)"],
    note: "Ideal, continuous conduction; D is the duty cycle as a fraction, 0 to 1.",
  },
  {
    tool: "Heat sink sizing",
    domain: "wiring",
    formulas: ["Tj = Ta + P × (θJC + θCS + θSA)", "θSA = (Tj − Ta) / P − θJC − θCS", "Tj = Ta + P × θJA  (no heatsink)"],
    note: "θ in °C/W: junction to case (datasheet), case to sink (interface), sink to air (heatsink rating). P is the power the part dissipates.",
  },

  // ---- PCB ----
  {
    tool: "Decoupling capacitor",
    domain: "pcb",
    formulas: ["Ztarget = ΔV / ΔI", "C = ΔI × t / ΔV", "f res = 1 / (2π √(ESL × C))"],
    note: "n alike in parallel: ESR/n, ESL/n, n × C, same resonance (Kyocera AVX, Y. Chase).",
  },
  {
    tool: "Via current capacity",
    domain: "pcb",
    formulas: ["A via = π × (r² − (r − b)²)", "vias ≥ A trace / A via", "R via = ρ × l / A via"],
    note: "IPC-2152's area rule; Brooks & Adam (2015) found it very cautious: the trace sets the via's temperature.",
  },
  {
    tool: "Planar (PCB) inductor",
    domain: "pcb",
    formulas: ["din = dout − 2n w − 2(n − 1) s", "davg = (dout + din) / 2", "ρ = (dout − din) / (dout + din)", "L = μ0 n² davg c1 / 2 · (ln(c2 / ρ)", "      + c3 ρ + c4 ρ²)", "Square: c = 1.27, 2.07, 0.18, 0.13"],
    note: "The inductance of a flat spiral on a PCB or a chip, square, hexagonal, octagonal or circular, from its turns, outer size, trace width and spacing, or the turns for an inductance: Mohan et al.'s current-sheet expression (IEEE JSSC 1999), with their modified Wheeler and monomial expressions and a segment sum after Grover as checks; the inner diameter, fill ratio, trace length and DC resistance.",
  },
  {
    tool: "TVS diode selection",
    domain: "wiring",
    formulas: ["VWM ≥ line's working voltage", "VC at the surge < what the part survives", "Surge ≤ IPPM (150 − TJ) / 125"],
    note: "The Vishay SMBJ (600 W, 10/1000 µs) TVS that stands off a line's working voltage, with its order code, its clamping voltage at the surge against what the protected part survives, and the surge against its pulse rating at the starting temperature; unidirectional or bidirectional.",
  },
  {
    tool: "Resettable fuse (PTC) sizing",
    domain: "wiring",
    formulas: ["Hold at T_hot ≥ load current", "Fault ≥ trip at T_cold", "V ≤ Vmax,  fault ≤ Imax", "Drop = I R,  loss = I² R"],
    note: "The smallest Bourns MF-R polymer PTC that holds a load at the hottest ambient (the data sheet's thermal derating table), with its order code, and the checks: a fault trips it at the coldest ambient, the supply is within its voltage, the fault within its interrupt current.",
  },
  {
    tool: "PLL loop filter",
    domain: "digital",
    formulas: ["T2 = \u03b3 / (\u03c9c\u00b2\u00b7T1)", "C1 = A0\u00b7T1/T2,  C2 = A0 \u2212 C1", "R2 = T2/C2,  N = fVCO / fPD"],
    note: "The passive loop filter of a charge-pump PLL, second or third order, from its loop bandwidth, phase margin, gamma and pole ratio (TI, Banerjee, PLL Performance, Simulation, and Design, ch. 38 and 39), rounded to standard parts with the real bandwidth and phase margin they give.",
  },
  {
    tool: "RGB LED mixing",
    domain: "active",
    formulas: ["x = X / (X + Y + Z),  y = Y / (X + Y + Z)", "Duty \u221d w\u1d62 \u00d7 y\u1d62 / I\u1d65\u1d62", "R = (Vs \u2212 VF) / 20 mA"],
    note: "A colour picked on a wheel or typed as #RRGGBB, made by an RGB LED (Broadcom ASMB-UTF0-0D20B): its chromaticity from the sRGB definition (W3C CSS Color 4), each die's PWM duty for that mix, and each die's series resistor.",
  },
  {
    tool: "Quiescent current",
    domain: "power",
    formulas: ["Time = capacity \u00f7 Iq", "1 year = 8766 h"],
    note: "Iq, the current a regulator draws for itself with no load, from ten maker datasheets (TPS7A02 25 nA to LM7805 8 mA), and how long it alone takes to empty a CR2032, an 18650 or a 12 V, 7 Ah block.",
  },
  {
    tool: "Lumen/Watt",
    domain: "active",
    formulas: ["lm = W \u00d7 efficacy", "LED: efficacy = \u03a6 \u00f7 (Vf \u00d7 If)", "Limit: 683 lm/W at 555 nm"],
    note: "Lumens from watts and watts for lumens, for a Samsung LM301B or Cree XM-L2 LED at its datasheet bin, an incandescent bulb by the EU's equivalence table, or your own lm/W.",
  },
  {
    tool: "4-20 mA loop",
    domain: "analog",
    formulas: ["I = 4 mA + 16 mA \u00d7 (x \u2212 x4) / (x20 \u2212 x4)", "Vr = I \u00d7 Rs", "Vsupply \u2265 Vmin + Vdrop + 20 mA \u00d7 (Rs + Rwire)"],
    note: "A measurement carried as a 4 to 20 mA loop current: the current for a value and back, the receiver's voltage across its sense resistor, the loop supply the transmitter needs (TI XTR115: 7.5 V) and the NAMUR NE 43 failure bands (3.6 mA or less, 21 mA or more).",
  },
  {
    tool: "Relay driver",
    domain: "power",
    formulas: ["Ic = (Vs \u2212 VCE(sat)) / Rcoil", "Rb \u2264 (Vpin \u2212 VBE(sat)) / (Ic / 10)", "Peak VCE = Vs + VF (+ Vz)"],
    note: "A relay coil switched by an onsemi 2N3904 from a microcontroller pin: the base resistor that saturates it, the coil voltage against the relay's must-operate and maximum, the flyback diode (or diode and zener) by Panasonic's guidance, and the collector's peak at turn-off.",
  },
  {
    tool: "RC snubber",
    domain: "power",
    formulas: ["\u03c90 = (dV/dt) / ((dV/dt)n \u00b7 E)", "C = 1 / (\u03c90\u00b2 L)", "Rs = 2 \u03c1 \u221a(L / C)"],
    note: "Per onsemi AN1048: the series R and C across a TRIAC that keep the voltage it sees at turn-off under its commutating (or static) dV/dt rating, for a chosen damping factor, with the peak voltage, the resistor's power and its table 1 minimum.",
  },
  {
    tool: "Power derating",
    domain: "wiring",
    formulas: ["Knee: P = P_r (T_m − T) / (T_m − T_k)", "Per °C: P = P25 − k (T − 25)", "θJA = 1 / k,  TJmax = 25 + P25 / k"],
    note: "The power a part may dissipate at an ambient temperature, from its datasheet's knee curve (resistors: Vishay CRCW, full power to 70 °C, none at 155 °C) or its derating factor (semiconductors: onsemi 2N3904, 5 mW/°C above 25 °C), and the hottest ambient a dissipation allows.",
  },
  {
    tool: "Starting current estimation",
    domain: "power",
    formulas: ["I = 1000 × kVA/hp × hp / (√3 V)", "Single phase: I = 1000 × kVA/hp × hp / V", "Star-delta: × 1/3", "Autotransformer at k: × k²", "Peak, ½ cycle: up to 2.8 × I"],
    note: "An induction motor's locked-rotor (starting) current from its nameplate's NEMA code letter (kVA per hp; U.S. DOE motor tip sheet #6 and an SIU lecture table), three or single phase, with the peak inrush and the current a star-delta or autotransformer starter draws.",
  },
  {
    tool: "Stepper motor torque/step",
    domain: "power",
    formulas: ["Angle = S / m,  per turn = (360 / S) m", "T = H sin(π θ / 2S)", "One microstep: H sin(π / 2m)", "Lag = (2S / π) asin(T_load / H)", "f = n (360 / S) m / 60"],
    note: "A stepper's angle and travel per microstep, the torque one microstep of error makes, how far a load holds the rotor behind its commanded position (from Microchip AN907's sine of torque against angle), and the step rate for a speed.",
  },
  {
    tool: "Back-EMF / Lenz's law",
    domain: "power",
    formulas: ["V = I R + E,  E = Ke ω", "τ = Kt I,  Kt = Ke = 1 / Kv  (SI)", "ω = (V − I R) / Ke", "Stall: I = V / R"],
    note: "A brushed DC motor as its circuit, the winding's resistance and the back-EMF the turning rotor makes (Lenz's law): its speed, current, back-EMF and efficiency under a load, its no-load speed and stall current, and its constant as Kv, Ke and Kt (Wikipedia, Motor constants).",
  },
  {
    tool: "RPM ↔ frequency conversion",
    domain: "power",
    formulas: ["n_s = 120 f / p", "n = n_s (1 − s)", "f_pulse = n × PPR × k / 60", "Resolution = 60 / (PPR k T) rpm"],
    note: "An AC motor's synchronous speed from its supply frequency and poles, less its slip, or the frequency a drive needs for a speed; and the pulse rate of an encoder, a tachometer or a stepper's steps, with the speed resolution of counting them for 100 ms.",
  },
  {
    tool: "Torque & power conversion",
    domain: "power",
    formulas: ["P = τ ω,  ω = 2π n / 60", "τ = P / ω", "P_in = P / η,  I = P_in / V", "1 hp = 550 ft·lbf/s = 745.7 W"],
    note: "A shaft's power from its torque and speed or the torque from the power, in N·m, mN·m, kgf·cm, oz·in, lb·in, lb·ft, W, kW, hp and PS (NIST SP 811's factors), and what the motor draws from its supply at an efficiency.",
  },
  {
    tool: "PoE classes",
    domain: "power",
    formulas: ["I = (V − √(V² − 4 R P)) / 2R", "P_PSE = V I,  loss = I² R", "V_device = V − I R", "R = ρ L (2 pairs),  ρ L / 2 (4 pairs)"],
    note: "The Power over Ethernet class a device needs (802.3af, at, bt; Classes 1 to 8, from the Ethernet Alliance's overview and TI's TPS2372 data sheet), then the real cable: the current, the power the PSE sources, the cable's loss and the voltage left at the device (the Ethernet Alliance's equation for PClass).",
  },
  {
    tool: "Power factor",
    domain: "power",
    formulas: ["Qc = P (tan φ − tan φ′)", "C = Qc / (2π f V²)   single phase", "C = Qc / (3 · 2π f U²)   delta", "C = Qc / (2π f U²)   star", "λ = P / S ≈ cos φ / √(1 + THDi²)"],
    note: "A load's apparent and reactive power, the capacitor that raises its power factor to a target (single phase, or three phase in delta or star; Qc from Schneider Electric's Electrical Installation Guide), the line current before and after, and the true power factor with a distorted current.",
  },
  {
    tool: "Trace inductance",
    domain: "pcb",
    formulas: ["L = L′ l,  L′ = Z0(air) / c", "No plane: L = 0.002 l [ln(2l / (w + t))", "      + 0.50049 + (w + t) / 3l] µH", "X = 2π f L", "V = L di/dt"],
    note: "A PCB trace's inductance with its return path: over a plane or between planes, the loop's inductance per length from the field solver (the line in air, L′ = Z0 / c), beside Wadell's and Wheeler's formulas; with no plane, Grover's partial inductance of a flat bar (Wadell's handbook), its high-frequency value and Terman's form.",
  },
  {
    tool: "Via impedance (R, L, C)",
    domain: "pcb",
    formulas: ["L = 0.002 l [ln(2l / ρ1) + ln ζ − 1] µH", "Loop: L = (μ0 h / π) ln(s / r)", "Z = √(L / C),  td = √(L C)", "R = ρCu T / (π (ρ1² − ρ2²))"],
    note: "A plated through via's inductance (Grover's tube, from Wadell's handbook), its capacitance to the planes (the app's field solver, a body of revolution), its resistance, its impedance √(L / C) and delay, the loop inductance with a return via (Johnson), and what it does to an edge on a 50 Ω line.",
  },
  {
    tool: "Thermal vias",
    domain: "pcb",
    formulas: ["θ = l / (λCu × π × (d + b) × b)", "θfill = l / (λfill × π × (d/2)²)", "θN = (θ ∥ θfill) / N", "Vias per side = ⌊(side − drill) / 1.2 mm⌋ + 1"],
    note: "l board thickness, d finished hole, b plating, λCu 384 W/m·K, SAC solder 57 (Fineline 2021, TTM ANN-8804). Under an exposed pad: 1.2 mm pitch, 0.33 mm (13 mil) vias (TI AN-1520).",
  },
  {
    tool: "Wire sizing",
    domain: "wiring",
    formulas: ["AWG: d(mm) = 0.127 × 92^((36 − n) / 39)", "R = 2L × (1/58 Ω·mm²/m) / A", "Vdrop = I × R"],
    note: "Six AWG steps double the diameter. The 2 is the round trip through both wires. Copper is 1/58 Ω·mm²/m at 20 °C, +0.393 % per °C.",
  },

  {
    tool: "Copper weight converter",
    domain: "pcb",
    formulas: ["1 oz/ft\u00b2 \u2248 34.3 \u00b5m \u2248 1.35 mil", "1 oz/ft\u00b2 = 305 g/m\u00b2", "outer: t \u2265 foil min. + plating \u2212 processing"],
    note: "IPC-2221A Tables 10-1 and 10-2: the foil's nominal and minimum thickness for \u215b to 4 oz, and the least copper left after processing (inner layers) or after plating (outer layers, 20 \u00b5m class 1\u20132, 25 \u00b5m class 3).",
  },
  {
    tool: "Annular ring calculator",
    domain: "pcb",
    formulas: ["land \u2265 a + 2b + c", "ring (worst case) = (land \u2212 a \u2212 c) / 2"],
    note: "IPC-2221A 9.1.1: a the largest hole (finished outside, drilled inside), b the minimum ring of Table 9-2 (0.025 mm internal, 0.05 mm external, 0.15 mm unplated), c the fabrication allowance of Table 9-1 (0.4, 0.25, 0.2 mm for Level A, B, C; +0.05 mm per oz above 1 oz and above 8 layers).",
  },
  {
    tool: "Via aspect ratio calculator",
    domain: "pcb",
    formulas: ["drill = finished hole + oversize", "PTH: + 0.1 mm \u00b7 NPTH: + 0", "aspect ratio = thickness / drill", "through hole: \u2264 5:1 easy, \u2264 8:1 usual rule"],
    note: "CAD tools take the finished hole; the fab drills plated holes 0.1 mm larger for the copper (Eurocircuits), unplated ones at size, to the nearest 0.05 mm bit. Through holes: 5:1 or less is easy for any fab, 8:1 is the usual design rule, 8 to 10:1 ask the fab. IPC-2221A (2003): Table 5-1 preferred 5:1 or less; Tables 9-3 and 9-4 give the smallest drill for buried and blind vias by depth and class; Table 4-3 the least copper plated in the hole; hole size tolerances are the drawing's min/max limits (9.2.5.3).",
  },
  {
    tool: "Flex PCB bend radius",
    domain: "pcb",
    formulas: ["1 layer: R = (C/2)\u00b7(100 \u2212 EB)/EB \u2212 D", "2 layers: R = (d/2 + C)\u00b7(100 \u2212 EB)/EB \u2212 D", "strain = y / (R + D + y)", "install: R \u2265 10 T \u00b7 bonded multilayer: 20 T"],
    note: "IPC-2223B (2007) 5.2.3.3: R the inside radius, C copper, D dielectric each side, d the core, EB the copper elongation allowed: rolled annealed copper 16 % for a one-time crease, 10 % (IPC-4562 minimum) to install, 0.3 % for dynamic flex. Also 10 \u00d7 the thickness to install (5.2.4.2) and 20 \u00d7 for more than 2 bonded layers (5.2.4.3).",
  },
  {
    tool: "IPC-7351 land pattern",
    domain: "pcb",
    formulas: ["Z = Lmin + 2JT + \u221a(CL\u00b2 + F\u00b2 + P\u00b2)", "G = S\u2032max \u2212 2JH \u2212 \u221a(CS\u00b2 + F\u00b2 + P\u00b2)", "X = Wmin + 2JS + \u221a(CW\u00b2 + F\u00b2 + P\u00b2)", "CS = \u221a(CL\u00b2 + 2CT\u00b2), S = L \u2212 2T", "Y = (Z \u2212 G)/2 \u00b7 C = (Z + G)/2"],
    note: "IPC-7351B (2010) 3.1.5: Z over the pads, G between them, X a pad's width; J the toe, heel and side fillets of Tables 3-2 to 3-22 at density level A, B or C; CL, CT, CW the part's tolerances, F the board's, P the placement's (0 in the IPC-7352 model). Rounded to 0.05 mm (0.02 under 1608); courtyard = larger of part and pads + excess each side, rounded up.",
  },
  {
    tool: "Padstack calculator",
    domain: "pcb",
    formulas: ["hole min = lead max + 0.25 \u00b7 0.20 \u00b7 0.15", "land = hole max + 0.50 \u00b7 0.35 \u00b7 0.30", "anti-pad = hole max + 1.00 \u00b7 0.70 \u00b7 0.50", "spoke = 0.6 \u00d7 land / spokes", "square or flat lead: \u221a(w\u00b2 + t\u00b2)"],
    note: "IPC-7251 (2008 draft) Tables 3-1 to 3-9 for Level A, B, C; the hole drawn is centred in IPC-2222 Table 9-5's tolerance range (+0.05 mm when the board is over 4 \u00d7 the hole), and Table 9-3 caps the largest hole at 0.7 mm over the thinnest lead (0.6 at C). The land equals IPC-2221A's a + 2b + c. Thermal spokes total 60 % of the land, all planes together at most 4.0 mm at 1 oz, 2.0 mm at 2 oz (IPC-2222 9.1.2).",
  },
  {
    tool: "Clearance & creepage",
    domain: "wiring",
    formulas: ["spacing = IPC-2221A Table 6-1 (V peak, B1\u2013A7)", "over 500 V: s(500 V) + (V \u2212 500) \u00d7 per-volt", "V peak = \u221a2 \u00d7 V rms"],
    note: "IPC-2221A (2003) 6.3: B1 inner layers; B2/B3 bare outer conductors up to / above 3050 m; B4 under solder mask; A5 conformal coat; A6/A7 component leads bare or coated. Per volt over 500 V: B1 0.0025, B2 0.005, B3 0.025, the rest 0.00305 mm. IEC 60664-1 creepage is not covered.",
  },
  {
    tool: "Fuse sizing",
    domain: "wiring",
    formulas: ["rating \u2265 I \u00f7 (0.75 \u00d7 rerating)", "melting I\u00b2t \u2265 pulse I\u00b2t \u00f7 share", "pulse I\u00b2t: ip\u00b2t, \u00bd ip\u00b2t, \u2153 ip\u00b2t, \u2155 ip\u00b2t"],
    note: "Littelfuse Fuseology Design Guide: load a fuse to 75 % of its rating at 25 \u00b0C, less by the rerating curve when hot; the pulse I\u00b2t must stay under 48 / 38 / 29 / 22 % of the melting I\u00b2t for 100 / 1,000 / 10,000 / 100,000 pulses; fuseholders at 60 %.",
  },
  {
    tool: "ESD protection basics",
    domain: "wiring",
    formulas: ["clamp \u2248 V(16 A TLP) + (I30 \u2212 16 A) \u00d7 RDYN", "f(\u22123 dB) = 1 \u00f7 (\u03c0 \u00d7 50 \u03a9 \u00d7 C)", "VRWM \u2265 signal"],
    note: "IEC 61000-4-2 contact 2 / 4 / 6 / 8 kV: first peak 7.5 / 15 / 22.5 / 30 A, 4 / 8 / 12 / 16 A at 30 ns (onsemi AND8308); gun 150 pF, 330 \u03a9. The 30 ns clamp at 8 kV equals the 16 A TLP figure (ST AN5241, TI SSZB130).",
  },
  {
    tool: "IEC cable reference",
    domain: "wiring",
    formulas: ["R = R(\u03a9/km) \u00d7 L \u00f7 1000", "drop = I \u00d7 2R", "1 kcmil = 0.5067 mm\u00b2"],
    note: "IEC 60228:2004 maximum conductor resistance at 20 \u00b0C: 1.5 mm\u00b2 copper 12.1 \u03a9/km solid or stranded, 13.3 flexible; 2.5 mm\u00b2 7.41 and 7.98; tinned wires a little more; aluminium from 10 mm\u00b2.",
  },
  {
    tool: "Battery pack builder",
    domain: "power",
    formulas: ["V = S \u00d7 V cell", "Ah = P \u00d7 Ah cell", "Wh = V \u00d7 Ah", "R = S \u00d7 R cell \u00f7 P"],
    note: "10S3P of Samsung INR18650-35E (3.6 V, 3.35 Ah): 36 V, 10.1 Ah, 362 Wh, 30 cells; I max 3 \u00d7 8 A = 24 A.",
  },
  {
    tool: "Power density",
    domain: "wiring",
    formulas: ["P = \u03a3 C (\u0394T \u00f7 L)^0.25 \u0394T A + 2A \u03b5\u03c3 (Ts\u2074 \u2212 Ta\u2074)", "C = 1.42 upright; 1.32 top, 0.59 underside flat", "TI: \u0394T = P \u00f7 (2A \u00d7 10 W/m\u00b2K)"],
    note: "2 W on a 100 \u00d7 80 mm board, upright in 25 \u00b0C air: 0.025 W/cm\u00b2, 11.7 \u00b0C rise (TI's h = 10 rule: 12.5 \u00b0C).",
  },
  {
    tool: "Enclosure heat",
    domain: "wiring",
    formulas: ["\u0394T = P \u00f7 (k A)", "k: painted steel or aluminium 5.51", "stainless 4.71, bare aluminium 1.94", "plastic 3.52 W/m\u00b2K", "A: the faces in air"],
    note: "3 W in a Hammond 1591XXSBK (ABS) on a table in 25 °C air: 0.0269 m² in air, 31.7 °C rise, 56.7 °C inside.",
  },
  {
    tool: "Trace width",
    domain: "pcb",
    formulas: ["ΔT = 215.3 · I² · W^−1.15 · Th^−1 (outer)", "R = ρ · L / (W · Th)"],
    note: "IPC-2152, as fitted by Brooks and Adam: W and Th in mils, 1 oz = 1.37 mil. Inner traces have their own fits.",
  },

  // ---- Tools ----
  {
    tool: "Ohm's law",
    domain: "basics",
    formulas: ["V = I × R", "P = V × I = I² × R = V² / R", "I = √(P / R) · V = √(P × R)"],
    note: "Any two of voltage, current, resistance and power give the other two.",
  },
  {
    tool: "AC Ohm's law",
    domain: "basics",
    formulas: ["XL = 2πfL · XC = 1 / (2πfC)", "Series: Z = R + j(XL − XC)", "V = I × Z · PF = P / S = cos φ"],
    note: "V = I × Z for R, L and C. In parallel the admittances 1/Z add. At resonance, f₀ = 1 / (2π√(LC)), XL and XC cancel.",
  },
  {
    tool: "Kirchhoff's laws",
    domain: "basics",
    formulas: ["Current law: ΣI = 0 at a node", "Voltage law: ΣV = 0 around a loop"],
    note: "Charge cannot pile up at a node, and a loop ends where it started: + for a current in or a rise, − for a current out or a drop.",
  },
  {
    tool: "SI prefix converter",
    domain: "basics",
    formulas: ["value in a prefix = value ÷ 10ⁿ", "p 10⁻¹² · n 10⁻⁹ · µ 10⁻⁶ · m 10⁻³", "k 10³ · M 10⁶ · G 10⁹"],
    note: "Engineering notation keeps to steps of 1000, so the number stays between 1 and 999.",
  },
  {
    tool: "Tolerance & error",
    domain: "basics",
    formulas: ["min = nominal × (1 − below / 100)", "max = nominal × (1 + above / 100)", "error = (measured − expected) / expected"],
    note: "The error × 100 is in %. A tolerance is the maker's worst case, not a typical spread. Code letters per IEC 60062: J ±5 %, K ±10 %, M ±20 %.",
  },
  {
    tool: "dB ratio",
    domain: "basics",
    formulas: ["power: dB = 10 log₁₀(P2 / P1)", "voltage, current: dB = 20 log₁₀(V2 / V1)"],
    note: "Power ratios use 10, voltage and current ratios 20: ×2 in voltage and ×4 in power are both +6.02 dB.",
  },
  {
    tool: "dB levels",
    domain: "basics",
    formulas: ["dBm = 10 log₁₀(P / 1 mW)", "dBV = 20 log₁₀(V / 1 V)", "dBu = 20 log₁₀(V / 0.7746 V)"],
    note: "A level is against a fixed reference. Voltages are rms; 0 dBm is 0 dBu only across 600 Ω.",
  },
  {
    tool: "RMS calculator",
    domain: "basics",
    formulas: ["Vrms = √(mean of v²)", "Sine: Vp / √2 · Triangle: Vp / √3", "Square: Vp · Pulse at duty D: Vp × √D", "Crest factor = Vpeak / Vrms"],
    note: "RMS is the DC value that heats a resistor the same. An average-responding meter is right only on a sine.",
  },
  {
    tool: "Unit converter",
    domain: "basics",
    formulas: ["°F = °C × 1.8 + 32 · K = °C + 273.15", "1 in = 25.4 mm = 1000 mil", "1 KiB = 1024 byte · 1 kB = 1000 byte"],
    note: "Temperature is the one offset scale; every other unit is a fixed factor (NIST SP 811).",
  },
  {
    tool: "PPM converter",
    domain: "basics",
    formulas: ["deviation = value × ppm / 10⁶", "1 % = 10 000 ppm", "error = (Vm − Vn) / Vn × 10⁶ ppm", "R(T2) = R(T1) × (1 + α·ΔT)"],
    note: "ppm is a relative value of 10⁻⁶ (SI Brochure §5.4.7). Vm is the measured value, Vn the nominal; α is the tempco, ppm/K × 10⁻⁶, and ΔT = T2 − T1.",
  },
];

// Sorted once here rather than hand-ordered above, so the list stays correct
// as entries are added anywhere in it — no risk of a manual reorder mistake,
// and filtering preserves this order since it just filters the sorted array.
FORMULAS.sort((a, b) => a.tool.localeCompare(b.tool, undefined, { sensitivity: "base" }));

// Case-insensitive match against topic name, formula text and the note —
// "duty cycle" should find the 555 timer even though "duty cycle" is not in
// its tool name. Markup (the overline spans) is left out of the match.
function searchFormulas(query) {
  // searchFold (app.js) lower-cases and drops apostrophes: Ohm’s finds Ohm's.
  const q = searchFold(query.trim());
  if (!q) return [];
  const text = (s) => searchFold(s.replace(/<[^>]+>/g, ""));
  // Where the query is found ranks the card: in the tool's name first, then in a formula, then in the note, each tier in the list's order (a
  // search for "transformer" leads with Transformer, not with a tool that mentions an autotransformer).
  const tier = (f) => (text(f.tool).includes(q) ? 0 : f.formulas.some(x => text(x).includes(q)) ? 1 : text(f.note).includes(q) ? 2 : 3);
  return FORMULAS.map((f, i) => [tier(f), i, f]).filter(([t]) => t < 3).sort((a, b) => a[0] - b[0] || a[1] - b[1]).map(([, , f]) => f);
}
