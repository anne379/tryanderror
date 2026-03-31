
export function parseQuestionNumber(questionNumber) {
    if (!questionNumber) return { main: 0, sub: '', subNum: 0, greek: 0 };


    let str = String(questionNumber).toLowerCase().trim().replace(/\.$/, '');


    str = str.replace(/[()]/g, '').replace(/\s+/g, '');


    const match = str.match(/^(\d+)([a-z]?)([ivx]*)([α-ω]?)$/);

    if (!match) {
        console.warn('Failed to parse question number:', questionNumber, '-> cleaned:', str);
        return { main: 0, sub: str, subNum: 0, greek: 0 };
    }

    const main = parseInt(match[1]) || 0;
    const sub = match[2] || ''; // a, b, c, etc.
    const roman = match[3] || ''; // i, ii, iii, iv, v, etc.
    const greek = match[4] || ''; // α, β, γ, etc.

    // Convert roman numerals to numbers
    const romanToNum = (r) => {
        const romanMap = {
            '': 0,
            i: 1,
            ii: 2,
            iii: 3,
            iv: 4,
            v: 5,
            vi: 6,
            vii: 7,
            viii: 8,
            ix: 9,
            x: 10
        };
        return romanMap[r] || 0;
    };

    // Convert Greek letters to numbers
    const greekToNum = (g) => {
        const greekMap = {
            '': 0,
            'α': 1,  // alpha
            'β': 2,  // beta
            'γ': 3,  // gamma
            'δ': 4,  // delta
            'ε': 5,  // epsilon
            'ζ': 6,  // zeta
            'η': 7,  // eta
            'θ': 8,  // theta
            'ι': 9,  // iota
            'κ': 10, // kappa
            'λ': 11, // lambda
            'μ': 12, // mu
            'ν': 13, // nu
            'ξ': 14, // xi
            'ο': 15, // omicron
            'π': 16, // pi
            'ρ': 17, // rho
            'σ': 18, // sigma
            'τ': 19, // tau
            'υ': 20, // upsilon
            'φ': 21, // phi
            'χ': 22, // chi
            'ψ': 23, // psi
            'ω': 24  // omega
        };
        return greekMap[g] || 0;
    };

    return {
        main,
        sub,
        subNum: romanToNum(roman),
        greek: greekToNum(greek)
    };
}

export function sortQuestionNumbers(questions) {
    return [...questions].sort((a, b) => {
        const aParsed = parseQuestionNumber(a.question_number);
        const bParsed = parseQuestionNumber(b.question_number);

        // First compare main numbers (1 vs 2)
        if (aParsed.main !== bParsed.main) {
            return aParsed.main - bParsed.main;
        }

        // Then compare sub-letters (a vs b)
        if (aParsed.sub !== bParsed.sub) {
            return aParsed.sub.localeCompare(bParsed.sub);
        }

        // Then compare roman numerals (i vs ii)
        if (aParsed.subNum !== bParsed.subNum) {
            return aParsed.subNum - bParsed.subNum;
        }

        // Finally compare Greek letters (α vs β)
        return aParsed.greek - bParsed.greek;
    });
}


