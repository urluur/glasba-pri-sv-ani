document.getElementById("printButton").addEventListener("click", () => {
    if (data.length === 0 || currentIndex < 0 || currentIndex >= data.length) {
        alert("Ni podatkov za izbrani dan.");
        return;
    }

    const row = data[currentIndex].map((s) => (s == null ? "" : s));

    const fields = [
        ["Blagoslovna", row[3] || "—"],
        ["Vstop", row[4] || "—"],
        ["Gospod usmili se", row[5] || "—"],
        ["Slava", row[6] || "—"],
        ["Psalm", row[7] || "—"],
        ["Aleluja oz. vrstica", row[8] || "—"],
        ["Vera", row[9] || "—"],
        ["Darovanje", row[10] || "—"],
        ["Svet", row[11] || "—"],
        ["Odpev po povzdigovanju", row[12] || "—"],
        ["Očenaš", row[13] || "—"],
        ["Jagnje božje", row[14] || "—"],
        [
            "Obhajilo 1",
            row[15]
                ? row[15].length <= 1
                    ? row[15]
                    : [
                        { text: "Najprej nekoliko tišine ali preludija, da se glavnina ljudi obhaja, nato:", style: "small" },
                        `${row[15]}`,
                    ]
                : "—",
        ],
        ["Obhajilo 2", row[16] || "—"],
        ["Po obhajilu", row[17] || "—"],
        ["Zaključek", row[18] || "—"],
    ];

    const docDefinition = {
        content: [
            { text: `Program pesmi za ${row[0]}`, style: "header" },
            { text: `Naslov: ${row[1] || "—"}`, style: "subheader" },
            { text: `Orgle: ${row[2] || "—"}`, style: "subheader" },
            // { text: `Blagoslovna: ${row[3] || "—"}`, style: "subheader" },
            {
                table: {
                    headerRows: 1,
                    widths: ["auto", "*"],
                    body: fields,
                },
                layout: {
                    // No borders
                    // hLineWidth: (i, node) => (i === 0 || i === node.table.body.length ? 0 : 1),
                    // vLineWidth: (i, node) => (i === 0 || i === node.table.widths.length ? 0 : 1),
                    // hLineColor: () => "#000000",
                    // vLineColor: () => "#000000",
                },
            },

            // {
            //     text: `
            //         SG - Slavimo Gospoda 1990
            //         SG II: Slavimo Gospoda 2026
            //         HG - Hvalimo Gospoda 1979
            //         VZG I - Vsi zapojmo Gospodu I.
            //         VZG II - Vsi zapojmo Gospodu II.
            //         M1 - Maše 1
            //         R1 - Razno 1
            //         MG - Marjan Grdadolnik: Psalmi, očitanja 2022
            //         KVA, KVB, KVC - Katarina Vidmar zbirke spevov za leto A, B, C.
            //         VŠ - p. Vendelin Špendov: Spevi med berili 1885.
            //         STD - Sprejmi ta dar 2009
            //         JT - Jože Trošt: Psalmi z odpevom
            //         JT4 - Spevi med berili 2004
            //     `, style: "small"
            // },

            {
                text: `
                    Kratice: SG - Slavimo Gospoda 1990 // SG II: Slavimo Gospoda 2026 // HG - Hvalimo Gospoda 1979 // VZG I - Vsi zapoimo Gospodu I. // VZG II - Vsi zapojmo Gospodu II. // M1 - Maše 1// R1 - Razno 1// MG - Marjan Grdadolnik: Psalmi, očitanja 2022 // KVA, KVB, KVC - Katarina Vidmar zbirke spevov za leto A, B, C. // VŠ - p. Vendelin Spendov: Spevi med berili 1885. // STD - Sprejmi ta dar 2009 // JT - Joże Trost: Psalmi z odpevom // JT4 - Spevi med berili 2004
                `, style: "small"
            },
        ],
        styles: {
            header: {
                fontSize: 18,
                bold: true,
                margin: [0, 0, 0, 8], // [left, top, right, bottom]
            },
            subheader: {
                fontSize: 16,
                margin: [0, 0, 0, 6],
            },
            small: {
                margin: [0, 0, 0, 2],
                fontSize: 10.5,
            },
        },
        defaultStyle: {
            font: "Roboto",
            fontSize: 16,
        },
    };

    // pdfMake.createPdf(docDefinition).open();
    pdfMake.createPdf(docDefinition).print();
});