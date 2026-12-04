(() => {
	const container = document.getElementById("transliterumilo_app");

	if (!container) return;

	container.innerHTML = `

<section class="transliterumilo">

	<header class="transliterumilo-header">
		<h2>Transliterumilo EO–Shaw (v2)</h2>
		<p>
			Transliteru inter la esperantlatina kaj la ŝava alfabetoj. Ĉi tiu ilo uzas la varion de Starling.
		</p>
	</header>

	<div class="transliterumilo-kontroloj">

		<fieldset class="transliterumilo-tipografio">

			<legend class="transliterumilo-panel-titolo">
				Tekstaj opcioj
			</legend>

			<div class="transliterumilo-tipografio-font">
				<span class="transliterumilo-kontrol-titolo">
					Tiparo
				</span>

				<div class="transliterumilo-font-opcioj">

					<button
						type="button"
						class="transliterumilo-font-btn aktiva"
						data-font="sans-serif"
						aria-pressed="true"
					>
						Sans-serif
					</button>

					<button
						type="button"
						class="transliterumilo-font-btn"
						data-font="serif"
						aria-pressed="false"
					>
						Serif
					</button>
				</div>
			</div>

			<div class="transliterumilo-tipografio-grandeco">
				<span class="transliterumilo-kontrol-titolo">
					Teksta grandeco
				</span>

				<div class="transliterumilo-grandeco-opcioj">
					<button
						type="button"
						id="transliterumilo-grandeco-malpli"
						aria-label="Malpliigi tekstan grandecon"
					>
						A−
					</button>

					<span id="transliterumilo-grandeco-valoro">
						100%
					</span>

					<button
						type="button"
						id="transliterumilo-grandeco-pli"
						aria-label="Pliigi tekstan grandecon"
					>
						A+
					</button>
				</div>
			</div>

		</fieldset>

		<fieldset class="transliterumilo-direkto">
			<legend>Transliteruma direkto</legend>

			<label>
				<input
					type="radio"
					name="transliterumilo-direkto"
					value="eo"
					checked
				>
				<span>Latina → Ŝava</span>
			</label>

			<label>
				<input
					type="radio"
					name="transliterumilo-direkto"
					value="shaw"
				>
				<span>Ŝava → Latina</span>
			</label>

			<button
				type="button"
				id="transliterumilo-inversigi"
				aria-label="Inversigi transliteruman direkton"
			>
				⇄ Inversigi
			</button>
		</fieldset>

		<fieldset class="transliterumilo-propraj-nomoj">
			<legend>
				<span>Propraj nomoj kaj sigloj</span>
				<button
					type="button"
					id="transliterumilo-propraj-nomoj-baskuligi"
					aria-controls="transliterumilo-propraj-nomoj-enhavo"
					aria-expanded="true"
					aria-label="Malgrandigi la liston de propraj nomoj kaj sigloj"
					title="Malgrandigi la liston"
				>
					<span class="transliterumilo-chevron" aria-hidden="true"></span>
				</button>
			</legend>

			<div id="transliterumilo-propraj-nomoj-enhavo">
				<label for="transliterumilo-propraj-nomoj">
					Unu nomon aŭ siglon por linio. La transliterilo uzos ĉi tiun liston por rekoni proprajn nomojn kaj siglojn, eĉ ĉe la komenco de frazo, kaj por konservi ilian ĝustan majuskligon dum transliterado. Tio estas aparte utila ĉe longaj tekstoj. La majuskloj de la ceteraj vortoj estos aŭtomate detektitaj.
				</label>

				<textarea
					id="transliterumilo-propraj-nomoj"
					rows="5"
					spellcheck="false"
					placeholder="Tomĉjo&#10;Lastaj Neŭronoj&#10;ONU"
				></textarea>
			</div>
		</fieldset>

	</div>

	<div class="transliterumilo-enigo">
		<label
			class="transliterumilo-label"
			for="transliterumilo-enigo"
		>
			1. Originala teksto
		</label>

		<textarea
			id="transliterumilo-enigo"
			rows="6"
			spellcheck="false"
		></textarea>

		<div class="transliterumilo-enigo-agoj">
			<span
				id="transliterumilo-karaktrokalkulo"
				aria-live="polite"
			>0 karaktroj</span>

			<button
				type="button"
				id="transliterumilo-forvisxi"
			>
				Forviŝi
			</button>
		</div>

		<p class="transliterumilo-averto">
			*Bonvolu ne uzi neesperantajn diakritaĵojn.
		</p>
	</div>

	<div class="transliterumilo-literoj" aria-label="Specialaj literoj">
		<span class="transliterumilo-literoj-titolo">
			Specialaj literoj
		</span>

		<div class="transliterumilo-literoj-butonoj">
			<button type="button" data-litero="ĉ">Ĉ</button>
			<button type="button" data-litero="ĥ">Ĥ</button>
			<button type="button" data-litero="ĝ">Ĝ</button>
			<button type="button" data-litero="ĵ">Ĵ</button>
			<button type="button" data-litero="ŝ">Ŝ</button>
			<button type="button" data-litero="ŭ">Ŭ</button>
			<button type="button" data-litero="·">·</button>
		</div>
	</div>

	<div class="transliterumilo-eligo">
		<label
			class="transliterumilo-label"
			for="transliterumilo-rezulto"
		>
			2. Transliterumita teksto
		</label>

		<textarea
			id="transliterumilo-rezulto"
			rows="6"
			readonly
		></textarea>

		<div class="transliterumilo-eligo-agoj">
			<button
				type="button"
				id="transliterumilo-kopii"
				disabled
			>
				Kopii
			</button>

			<span
				id="transliterumilo-kopio-stato"
				aria-live="polite"
			></span>
		</div>
	</div>

</section>

	`;

	// ==========================================
	// KONTROLOJ DE TIPOGRAFIO
	// ==========================================

	const tekstajKampoj = container.querySelectorAll(
		"#transliterumilo-enigo, #transliterumilo-rezulto"
	);

	const fontButonoj = container.querySelectorAll(
		"[data-font]"
	);

	const malpliButono = container.querySelector(
		"#transliterumilo-grandeco-malpli"
	);

	const pliButono = container.querySelector(
		"#transliterumilo-grandeco-pli"
	);

	const grandecoValoro = container.querySelector(
		"#transliterumilo-grandeco-valoro"
	);

	let tekstaGrandeco = 100;

	// ==========================================
	// ŜANĜI TIPARON
	// ==========================================

	function aplikiTiparon(fonto) {
		const fontFamilio = fonto === "sans-serif"
			? '"Inter Alia", sans-serif'
			: '"Doolittle Garamond", serif';

		tekstajKampoj.forEach(kampo => {
			kampo.style.fontFamily = fontFamilio;
		});

		fontButonoj.forEach(opcio => {
			const aktiva = opcio.dataset.font === fonto;

			opcio.classList.toggle("aktiva", aktiva);
			opcio.setAttribute("aria-pressed", aktiva);
		});
	}

	fontButonoj.forEach(butono => {
		butono.addEventListener("click", () => {
			aplikiTiparon(butono.dataset.font);
		});
	});

	// Apliki Inter Alia tuj kiam la ilo ŝargiĝas
	aplikiTiparon("sans-serif");

	// Ŝanĝi tekstan grandecon
	function ĝisdatigiGrandecon() {
		tekstajKampoj.forEach(kampo => {
			kampo.style.fontSize = `${tekstaGrandeco}%`;
		});

		grandecoValoro.textContent = `${tekstaGrandeco}%`;

		malpliButono.disabled = tekstaGrandeco <= 70;
		pliButono.disabled = tekstaGrandeco >= 150;
	}

	malpliButono.addEventListener("click", () => {
		tekstaGrandeco = Math.max(70, tekstaGrandeco - 10);
		ĝisdatigiGrandecon();
	});

	pliButono.addEventListener("click", () => {
		tekstaGrandeco = Math.min(150, tekstaGrandeco + 10);
		ĝisdatigiGrandecon();
	});

	ĝisdatigiGrandecon();

	// ==========================================
	// NOVAJ FUNKCIOJ
	// ==========================================

	const input = container.querySelector("#transliterumilo-enigo");
	const result = container.querySelector("#transliterumilo-rezulto");

	const characterCount = container.querySelector(
		"#transliterumilo-karaktrokalkulo"
	);

	const clearButton = container.querySelector(
		"#transliterumilo-forvisxi"
	);

	const swapButton = container.querySelector(
		"#transliterumilo-inversigi"
	);

	const copyButton = container.querySelector(
		"#transliterumilo-kopii"
	);

	const copyStatus = container.querySelector(
		"#transliterumilo-kopio-stato"
	);

	const properNamesInput = container.querySelector(
		"#transliterumilo-propraj-nomoj"
	);

	const properNamesContent = container.querySelector(
		"#transliterumilo-propraj-nomoj-enhavo"
	);

	const properNamesToggle = container.querySelector(
		"#transliterumilo-propraj-nomoj-baskuligi"
	);

	function agordiProprajnNomojnFalditaj(faldita) {
		properNamesContent.hidden = faldita;
		properNamesToggle.dataset.faldita = String(faldita);
		properNamesToggle.setAttribute("aria-expanded", String(!faldita));
		properNamesToggle.setAttribute(
			"aria-label",
			faldita
				? "Restarigi la liston de propraj nomoj kaj sigloj"
				: "Malgrandigi la liston de propraj nomoj kaj sigloj"
		);
		properNamesToggle.title = faldita
			? "Restarigi la liston"
			: "Malgrandigi la liston";
	}

	properNamesToggle.addEventListener("click", () => {
		agordiProprajnNomojnFalditaj(!properNamesContent.hidden);
	});

	const properNamesStorageKey = "transliterumilo-propraj-nomoj";
	const esperantoWord = "A-Za-zĈĤĜĴŜŬĉĥĝĵŝŭ";
	const esperantoWordPattern = new RegExp(`[${esperantoWord}]+`, "gu");

	function ŝargiProprajnNomojn() {
		try {
			properNamesInput.value = localStorage.getItem(properNamesStorageKey) || "";
		} catch (error) {
			// La transliterumilo restas uzebla kiam localStorage ne haveblas.
			properNamesInput.value = "";
		}
	}

	function konserviProprajnNomojn() {
		try {
			localStorage.setItem(properNamesStorageKey, properNamesInput.value);
		} catch (error) {
			// La listo restas aktiva dum la nuna sesio.
		}
	}

	function eskapiRegulesprimon(teksto) {
		return teksto.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
	}

	function akiriProprajnNomojn() {
		return properNamesInput.value
			.split(/\r?\n/u)
			.map(nomo => nomo.trim())
			.filter(nomo => new RegExp(`^[${esperantoWord}]+(?:\\s+[${esperantoWord}]+)*$`, "u").test(nomo))
			.filter((nomo, indekso, nomoj) =>
				nomoj.findIndex(alia => alia.toLocaleLowerCase() === nomo.toLocaleLowerCase()) === indekso
			)
			.sort((unua, dua) => dua.length - unua.length);
	}

	// Kalkuli la signojn de la originala teksto
	function ĝisdatigiKaraktrokalkulon() {
		const count = Array.from(input.value).length;

		characterCount.textContent =
			`${count} ${count === 1 ? "skribsigno" : "skribsignoj"}`;
	}

	// Forviŝi ambaŭ tekstokampojn
	clearButton.addEventListener("click", () => {
		input.value = "";
		input.dispatchEvent(new Event("input", { bubbles: true }));
		input.focus();

		copyStatus.textContent = "";
	});

	// Inversigi la transliteruman direkton
	swapButton.addEventListener("click", () => {

	  // Kopii la rezulton en la originalan tekston
	  input.value = result.value;

	  // Ŝanĝi la direkton
	  const aktuala = container.querySelector(
	    'input[name="transliterumilo-direkto"]:checked'
	  );

	  const novaValoro = aktuala.value === "eo" ? "shaw" : "eo";

	  container.querySelector(
	    `input[name="transliterumilo-direkto"][value="${novaValoro}"]`
	  ).checked = true;

	  // Ĝisdatigi la transliterumadon
	  ĝisdatigiTransliterumon();

	});

	// Kopii la transliterumitan tekston
	copyButton.addEventListener("click", async () => {
		if (!result.value) return;

		try {
			if (navigator.clipboard && window.isSecureContext) {
				await navigator.clipboard.writeText(result.value);
			} else {
				result.focus();
				result.select();

				const copied = document.execCommand("copy");

				if (!copied) {
					throw new Error("Kopiado malsukcesis");
				}

				input.focus();
			}

			copyStatus.textContent = "Kopiite!";

		} catch (error) {
			copyStatus.textContent =
				"Ne eblis kopii. Elektu la tekston permane.";

			result.focus();
			result.select();
		}
	});


	// ==========================================
	// DETEKTI FRAZKOMENCOJN KAJ MAJUSKLOJN
	// ==========================================

	function estasKomencoDeFrazo(teksto, pozicio) {
		const antaua = teksto.slice(0, pozicio);

		// Komenco de teksto
		if (!antaua.trim()) return true;

		// Nova linio aŭ alineo
		if (/\r?\n\s*$/u.test(antaua)) return true;

		// Post frazfinaj signoj
		return /[.!?…]["'’”»)\]}]*\s*$/u.test(antaua);
	}

	function aldoniListajnPunktomezojn(teksto) {
		return akiriProprajnNomojn().reduce((rezulto, nomo) => {
			const vortoj = nomo.split(/\s+/u).map(eskapiRegulesprimon);
			const modelo = vortoj.join("\\s+");
			const esprimo = new RegExp(
				`(^|[^${esperantoWord}·])(${modelo})(?=$|[^${esperantoWord}])`,
				"giu"
			);

			return rezulto.replace(esprimo, (tuta, prefikso, trovita) =>
				`${prefikso}${trovita.replace(esperantoWordPattern, vorto => `·${vorto}`)}`
			);
		}, teksto);
	}

	// Aldoni aŭtomatan mezpunkton antaŭ propraj nomoj
	function aldoniAŭtomatajnPunktomezojn(teksto) {
		const kunListajNomoj = aldoniListajnPunktomezojn(teksto);

		return kunListajNomoj.replace(
			/(·?)([A-Za-zĈĤĜĴŜŬĉĥĝĵŝŭ]+)/gu,
			(tuta, markilo, vorto, pozicio) => {

				// Respekti permane enmetitan mezpunkton
				if (markilo) return tuta;

				// Nur vortoj komenciĝantaj per majusklo
				if (vorto[0] === vorto[0].toLowerCase()) {
					return tuta;
				}

				// Mallongaj majusklaj sigloj restas rekoneblaj eĉ ĉe frazkomenco.
				const estasSiglo = vorto.length > 1 && vorto === vorto.toUpperCase();

				// Ne marki ordinaran majusklon ĉe frazkomenco.
				if (!estasSiglo && estasKomencoDeFrazo(kunListajNomoj, pozicio)) {
					return tuta;
				}

				return `·${vorto}`;
			}
		);
	}

	function restarigiListajnNomojn(teksto) {
		return akiriProprajnNomojn().reduce((rezulto, nomo) => {
			const vortoj = nomo.split(/\s+/u).map(eskapiRegulesprimon);
			const modelo = `·${vortoj[0]}${vortoj.slice(1).map(vorto => `\\s+·?${vorto}`).join("")}`;
			const esprimo = new RegExp(
				`(^|[^${esperantoWord}])(${modelo})(?=$|[^${esperantoWord}])`,
				"giu"
			);

			return rezulto.replace(esprimo, (tuta, prefikso) => `${prefikso}${nomo}`);
		}, teksto);
	}

	// Restarigi majusklojn el la ŝava alfabeto
	function restarigiMajusklojn(teksto) {
		const kunListajNomoj = restarigiListajnNomojn(teksto);

		return kunListajNomoj.replace(
			/(·?)([a-zĉĥĝĵŝŭ]+)/gu,
			(tuta, markilo, vorto, pozicio) => {

				// Majuskligi ĉe mezpunkto aŭ frazkomenco
				if (
					!markilo &&
					!estasKomencoDeFrazo(kunListajNomoj, pozicio)
				) {
					return tuta;
				}

				return vorto[0].toUpperCase() + vorto.slice(1);
			}
		);
	}

	ŝargiProprajnNomojn();
	properNamesInput.addEventListener("input", () => {
		konserviProprajnNomojn();
		ĝisdatigiTransliterumon();
	});


	// ==========================================
	// TRANSLITERUMADO EO → ŜAVA
	// ==========================================

	var transliterumi_EO = function(InputText) {

    InputText = aldoniAŭtomatajnPunktomezojn(InputText);

    InputText = InputText

		InputText = InputText
			.replace(/\u0061/g, '𐑨') // a
			.replace(/\u0062/g, '𐑚') // b
			.replace(/\u0063/g, '𐑔') // c
			.replace(/\u0064/g, '𐑛') // d
			.replace(/\u0065/g, '𐑧') // e
			.replace(/\u0066/g, '𐑓') // f
			.replace(/\u0067/g, '𐑜') // g
			.replace(/\u0068/g, '𐑣') // h
			.replace(/\u0069/g, '𐑦') // i
			.replace(/\u006A/g, '𐑢') // j
			.replace(/\u006B/g, '𐑒') // k
			.replace(/\u006C/g, '𐑤') // l
			.replace(/\u006D/g, '𐑫') // m
			.replace(/\u006E/g, '𐑵') // n
			.replace(/\u006F/g, '𐑩') // o
			.replace(/\u0070/g, '𐑐') // p
			.replace(/\u0072/g, '𐑮') // r
			.replace(/\u0073/g, '𐑕') // s
			.replace(/\u0074/g, '𐑑') // t
			.replace(/\u0075/g, '𐑪') // u
			.replace(/\u0076/g, '𐑝') // v
			.replace(/\u007A/g, '𐑟') // z

			.replace(/\u0109/g, '𐑗') // ĉ
			.replace(/\u0125/g, '𐑙') // ĥ
			.replace(/\u011D/g, '𐑡') // ĝ
			.replace(/\u0135/g, '𐑠') // ĵ
			.replace(/\u015D/g, '𐑖') // ŝ
			.replace(/\u016D/g, '𐑘') // ŭ

			.replace(/\u0041/g, '𐑨') // A
			.replace(/\u0042/g, '𐑚') // B
			.replace(/\u0043/g, '𐑔') // C
			.replace(/\u0044/g, '𐑛') // D
			.replace(/\u0045/g, '𐑧') // E
			.replace(/\u0046/g, '𐑓') // F
			.replace(/\u0047/g, '𐑜') // G
			.replace(/\u0048/g, '𐑣') // H
			.replace(/\u0049/g, '𐑦') // I
			.replace(/\u004A/g, '𐑢') // J
			.replace(/\u004B/g, '𐑒') // K
			.replace(/\u004C/g, '𐑤') // L
			.replace(/\u004D/g, '𐑫') // M
			.replace(/\u004E/g, '𐑵') // N
			.replace(/\u004F/g, '𐑩') // O
			.replace(/\u0050/g, '𐑐') // P
			.replace(/\u0052/g, '𐑮') // R
			.replace(/\u0053/g, '𐑕') // S
			.replace(/\u0054/g, '𐑑') // T
			.replace(/\u0055/g, '𐑪') // U
			.replace(/\u0056/g, '𐑝') // V
			.replace(/\u005A/g, '𐑟') // Z

			.replace(/\u0108/g, '𐑗') // Ĉ
			.replace(/\u0124/g, '𐑙') // Ĥ
			.replace(/\u011C/g, '𐑡') // Ĝ
			.replace(/\u0134/g, '𐑠') // Ĵ
			.replace(/\u015C/g, '𐑖') // Ŝ
			.replace(/\u016C/g, '𐑘'); // Ŭ

		result.value = InputText;
	};

	// ==========================================
	// TRANSLITERUMADO ŜAVA → EO
	// ==========================================

	var transliterumi_EO_Sx = function(InputText) {

		InputText = InputText
			.replace(/\u{10468}/gu, 'a') // a
			.replace(/\u{1045A}/gu, 'b') // b
			.replace(/\u{10454}/gu, 'c') // c
			.replace(/\u{1045B}/gu, 'd') // d
			.replace(/\u{10467}/gu, 'e') // e
			.replace(/\u{10453}/gu, 'f') // f
			.replace(/\u{1045C}/gu, 'g') // g
			.replace(/\u{10463}/gu, 'h') // h
			.replace(/\u{10466}/gu, 'i') // i
			.replace(/\u{10462}/gu, 'j') // j
			.replace(/\u{10452}/gu, 'k') // k
			.replace(/\u{10464}/gu, 'l') // l
			.replace(/\u{1046B}/gu, 'm') // m
			.replace(/\u{10475}/gu, 'n') // n
			.replace(/\u{10469}/gu, 'o') // o
			.replace(/\u{10450}/gu, 'p') // p
			.replace(/\u{1046E}/gu, 'r') // r
			.replace(/\u{10455}/gu, 's') // s
			.replace(/\u{10451}/gu, 't') // t
			.replace(/\u{1046A}/gu, 'u') // u
			.replace(/\u{1045D}/gu, 'v') // v
			.replace(/\u{1045F}/gu, 'z') // z

			.replace(/\u{10457}/gu, 'ĉ') // ĉ
			.replace(/\u{10459}/gu, 'ĥ') // ĥ
			.replace(/\u{10461}/gu, 'ĝ') // ĝ
			.replace(/\u{10460}/gu, 'ĵ') // ĵ
			.replace(/\u{10456}/gu, 'ŝ') // ŝ
			.replace(/\u{10458}/gu, 'ŭ') // ŭ

			.replace(/\u{10473}/gu, 'on') // on 𐑳
			.replace(/\u{10472}/gu, 'aŭ') // aŭ 𐑲
			.replace(/\u{10471}/gu, 'eŭ') // eŭ 𐑱
			.replace(/\u{10470}/gu, 'i') // i 𐑰
			.replace(/\u{1045E}/gu, 'dz'); // dz 𐑔

			// Restarigi aŭtomate la majusklojn
			InputText = restarigiMajusklojn(InputText);

			result.value = InputText;
	};

	// ==========================================
	// DIREKTO DE LA TRANSLITERUMADO
	// ==========================================

	const direktoj = container.querySelectorAll(
		'input[name="transliterumilo-direkto"]'
	);

	function ĝisdatigiTransliterumon() {
		const teksto = input.value;

		ĝisdatigiKaraktrokalkulon();

		copyButton.disabled = teksto.length === 0;

		const direkto = container.querySelector(
			'input[name="transliterumilo-direkto"]:checked'
		).value;

		if (direkto === "eo") {
			transliterumi_EO(teksto);
		} else {
			transliterumi_EO_Sx(teksto);
		}
	}

	// Ĝisdatigi kiam la uzanto tajpas
	input.addEventListener("input", ĝisdatigiTransliterumon);

	// Ĝisdatigi kiam la direkto ŝanĝiĝas
	direktoj.forEach((radio) => {
		radio.addEventListener("change", ĝisdatigiTransliterumon);
	});

	// Komenca ĝisdatigo
	ĝisdatigiTransliterumon();

	// ==========================================
	// ENMETI SPECIALAJN LITEROJN
	// ==========================================

	container.querySelectorAll("[data-litero]").forEach((button) => {
		button.addEventListener("click", () => {
			const litero = button.dataset.litero;
			const komenco = input.selectionStart;
			const fino = input.selectionEnd;

			input.setRangeText(litero, komenco, fino, "end");
			input.focus();
			input.dispatchEvent(new Event("input"));
		});
	});

})();
