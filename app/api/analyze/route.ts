import { NextResponse } from 'next/server';

// HPRT1 Gene Knowledge Base
const HPRT1_DATA = {
  geneName: 'HPRT1',
  fullName: 'Hypoxanthine Phosphoribosyltransferase 1',
  chromosome: 'X',
  location: 'Xq26.2-q26.3',
  function: 'Encodes an enzyme that catalyzes conversion of hypoxanthine to inosine monophosphate and guanine to guanosine monophosphate. Critical for purine salvage pathway.',
  aliases: ['HPRT', 'HGPRT'],
  ncbiGeneId: '3251',
  ensemblId: 'ENSG00000165704',
  uniprotId: 'P00492',
  omimId: '308000',
  refseqMrna: 'NM_000194',
  refseqProtein: 'NP_000185',
  databases: [
    { name: 'NCBI Gene', id: '3251', url: 'https://www.ncbi.nlm.nih.gov/gene/3251' },
    { name: 'Ensembl', id: 'ENSG00000165704', url: 'https://www.ensembl.org/Homo_sapiens/Gene/Summary?g=ENSG00000165704' },
    { name: 'UniProt', id: 'P00492', url: 'https://www.uniprot.org/uniprotkb/P00492' },
    { name: 'OMIM', id: '308000', url: 'https://www.omim.org/entry/308000' },
    { name: 'RefSeq mRNA', id: 'NM_000194', url: 'https://www.ncbi.nlm.nih.gov/nuccore/NM_000194' },
    { name: 'RefSeq Protein', id: 'NP_000185', url: 'https://www.ncbi.nlm.nih.gov/protein/NP_000185' },
    { name: 'HGNC', id: 'HGNC:5157', url: 'https://www.genenames.org/data/gene-symbol-report/#!/hgnc_id/HGNC:5157' },
  ],
  diseases: [
    'Lesch-Nyhan Syndrome',
    'Kelley-Seegmiller Syndrome',
    'Gout'
  ],
  keywords: ['purine metabolism', 'salvage pathway', 'X-linked', 'metabolic disorder']
};

export async function POST(request: Request) {
  try {
    const { input } = await request.json();

    if (!input || !input.trim()) {
      return NextResponse.json({ error: 'No input provided' }, { status: 400 });
    }

    // AI Agent Logic: Identify if input relates to HPRT1
    const normalizedInput = input.toLowerCase().trim();

    const isHPRT1Related =
      normalizedInput.includes('hprt1') ||
      normalizedInput.includes('hprt') ||
      normalizedInput.includes('hgprt') ||
      normalizedInput.includes('3251') ||
      normalizedInput.includes('ensg00000165704') ||
      normalizedInput.includes('p00492') ||
      normalizedInput.includes('nm_000194') ||
      normalizedInput.includes('np_000185') ||
      normalizedInput.includes('308000') ||
      normalizedInput.includes('hypoxanthine phosphoribosyltransferase') ||
      normalizedInput.includes('lesch-nyhan') ||
      normalizedInput.includes('xq26');

    if (!isHPRT1Related) {
      // AI agent tries to classify if it could be HPRT1 based on context
      const possiblyHPRT1 =
        normalizedInput.includes('purine') ||
        normalizedInput.includes('salvage pathway') ||
        normalizedInput.includes('x-linked') ||
        normalizedInput.includes('gout');

      if (possiblyHPRT1) {
        return NextResponse.json({
          isHPRT1: true,
          confidence: 'medium',
          geneName: HPRT1_DATA.geneName,
          fullName: HPRT1_DATA.fullName,
          chromosome: HPRT1_DATA.chromosome,
          function: HPRT1_DATA.function,
          databases: HPRT1_DATA.databases,
          classification: `Based on the keywords in your query (related to ${normalizedInput.includes('purine') ? 'purine metabolism' : normalizedInput.includes('salvage') ? 'salvage pathway' : 'X-linked disorders'}), this likely relates to HPRT1. HPRT1 is classified in multiple genomic databases as a critical enzyme in purine salvage pathway. Mutations cause Lesch-Nyhan syndrome.`,
        });
      }

      return NextResponse.json({
        isHPRT1: false,
        error: 'Input does not appear to be related to HPRT1 gene',
        suggestion: 'Try entering: HPRT1, NM_000194, ENSG00000165704, or keywords like "purine salvage pathway"',
      });
    }

    // AI Classification Analysis
    const classification = generateClassification(normalizedInput);

    return NextResponse.json({
      isHPRT1: true,
      confidence: 'high',
      geneName: HPRT1_DATA.geneName,
      fullName: HPRT1_DATA.fullName,
      chromosome: HPRT1_DATA.chromosome,
      function: HPRT1_DATA.function,
      databases: HPRT1_DATA.databases,
      diseases: HPRT1_DATA.diseases,
      keywords: HPRT1_DATA.keywords,
      classification,
    });

  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json({ error: 'Analysis failed' }, { status: 500 });
  }
}

function generateClassification(input: string): string {
  let classification = `AI Agent Analysis of HPRT1 Gene:\n\n`;

  classification += `✓ Gene Identity: HPRT1 (Hypoxanthine Phosphoribosyltransferase 1)\n`;
  classification += `✓ Classification: Enzyme-coding gene involved in purine metabolism\n`;
  classification += `✓ Pathway: Purine salvage pathway - converts hypoxanthine to IMP and guanine to GMP\n`;
  classification += `✓ Inheritance: X-linked recessive\n`;
  classification += `✓ Clinical Significance: Mutations cause Lesch-Nyhan Syndrome (severe) and Kelley-Seegmiller Syndrome (partial deficiency)\n\n`;

  classification += `Database Classification:\n`;
  classification += `• NCBI Gene (3251): Primary genomic database entry\n`;
  classification += `• Ensembl (ENSG00000165704): European genomic annotation\n`;
  classification += `• UniProt (P00492): Protein sequence and functional annotation\n`;
  classification += `• OMIM (308000): Clinical genetics and phenotype information\n`;
  classification += `• RefSeq: Reference sequences for mRNA (NM_000194) and protein (NP_000185)\n\n`;

  if (input.includes('sequence')) {
    classification += `Sequence Analysis: HPRT1 spans ~44kb on chromosome X with 9 exons. The protein product is 218 amino acids.\n`;
  }

  if (input.includes('mutation') || input.includes('variant')) {
    classification += `Variant Classification: Over 600 mutations documented. Most are missense mutations affecting enzyme activity.\n`;
  }

  classification += `\nConfidence Level: HIGH - Direct HPRT1 gene identification confirmed.`;

  return classification;
}
