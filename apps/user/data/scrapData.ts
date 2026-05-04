export interface ScrapType {
    id: string;
    name: string;
    price: string;
    unit: string;
}

export interface ScrapProcessStep {
    id: string;
    title: string;
    description: string;
}

export interface ScrapData {
    title: string;
    subtitle: string;
    totalGenerated: string;
    totalGeneratedUnit: string;
    recycleRate: string;
    types: ScrapType[];
    recyclableInto: string[];
    processSteps: ScrapProcessStep[];
    harmfulEffects: string[];
}

export const scrapData: Record<string, ScrapData> = {
    paper: {
        title: 'Paper Scrap',
        subtitle: 'Newspapers, cardboard, and office paper',
        totalGenerated: '12 million',
        totalGeneratedUnit: 'tons/year',
        recycleRate: '27%',
        types: [
            { id: '1', name: 'Books', price: '₹8', unit: 'kg' },
            { id: '2', name: 'Magazine', price: '₹2', unit: 'kg' },
            { id: '3', name: 'Newspaper', price: '₹9', unit: 'kg' },
            { id: '4', name: 'Cart Boxes', price: '₹7', unit: 'kg' },
            { id: '5', name: 'Office Paper', price: '₹8', unit: 'kg' },
        ],
        recyclableInto: [
            'Tissue Paper',
            'Egg Cartons',
            'Cardboard',
            'New paper products',
            'New Add-on products',
        ],
        processSteps: [
            { id: 's1', title: 'Collection', description: 'Paper recycling starts with separating clean paper from other waste for collection and processing.' },
            { id: 's2', title: 'Transportation and Sorting', description: 'Collected paper is transported to an MRF for measurement, sorting, and categorization based on paper type.' },
            { id: 's3', title: 'Shredding & Pulping', description: 'Shredded paper is mixed with water and chemicals in a paper mill to create pulp, which is then further processed.' },
            { id: 's4', title: 'De-inking', description: 'De-inking removes dyes and inks from pulp using centrifugation or flotation, preparing it for paper production.' },
            { id: 's5', title: 'Finishing', description: 'Bleaching whitens cleaned-up pulp, then rolls and dried into continuous sheets of paper, ready for product manufacturing.' },
        ],
        harmfulEffects: [
            'Deforestation for paper production',
            'Paper in landfills generates methane',
            'Bleaching chemicals harm waterways',
        ],
    },
    plastic: {
        title: 'Plastic Scrap',
        subtitle: 'Bottles, containers, and packaging materials',
        totalGenerated: '3.4 million',
        totalGeneratedUnit: 'tons/year',
        recycleRate: '60%',
        types: [
            { id: '1', name: 'Mix Plastic', price: '₹6', unit: 'kg' },
            { id: '2', name: 'Hard Plastic', price: '₹2', unit: 'kg' },
            { id: '3', name: 'PET Bottles', price: '₹12', unit: 'kg' },
            { id: '4', name: 'PVC Pipes', price: '₹8', unit: 'kg' },
        ],
        recyclableInto: [
            'New Bottles',
            'Clothing Fabrics',
            'Furniture',
            'Construction Materials',
        ],
        processSteps: [
            { id: 's1', title: 'Collection & Sorting', description: 'Plastic is collected and separated by type using resin identification codes.' },
            { id: 's2', title: 'Shredding', description: 'Sorted plastic is broken down into small flakes for easier processing.' },
            { id: 's3', title: 'Washing', description: 'Flakes are thoroughly cleaned to remove contaminants, labels, and adhesives.' },
            { id: 's4', title: 'Melting & Pelleting', description: 'Clean flakes are melted and extruded into uniform pellets for manufacturing.' },
            { id: 's5', title: 'Manufacturing', description: 'Pellets are used as raw material to create new plastic products.' },
        ],
        harmfulEffects: [
            'Takes hundreds of years to decompose',
            'Microplastics enter the food chain',
            'Releases toxic chemicals when burned',
        ],
    },
    metal: {
        title: 'Metal Scrap',
        subtitle: 'Iron, aluminum, copper, and brass products',
        totalGenerated: '11.5 million',
        totalGeneratedUnit: 'tons/year',
        recycleRate: '75%',
        types: [
            { id: '1', name: 'Iron', price: '₹22', unit: 'kg' },
            { id: '2', name: 'Steel', price: '₹35', unit: 'kg' },
            { id: '3', name: 'Tin', price: '₹13', unit: 'kg' },
            { id: '4', name: 'Copper Wire', price: '₹250', unit: 'kg' },
            { id: '5', name: 'Copper', price: '₹550', unit: 'kg' },
            { id: '6', name: 'Brass', price: '₹320', unit: 'kg' },
            { id: '7', name: 'Aluminium', price: '₹110', unit: 'kg' },
        ],
        recyclableInto: [
            'Automobile Parts',
            'Construction Beams',
            'New Cans & Containers',
            'Electrical Wires',
        ],
        processSteps: [
            { id: 's1', title: 'Collection', description: 'Metal scrap is gathered from various industrial and household sources.' },
            { id: 's2', title: 'Sorting', description: 'Ferrous and non-ferrous metals are separated using magnets and sensors.' },
            { id: 's3', title: 'Processing & Shredding', description: 'Sorted metals are compacted and shredded into smaller pieces.' },
            { id: 's4', title: 'Melting', description: 'Shredded metal is melted in large industrial furnaces at high temperatures.' },
            { id: 's5', title: 'Purification & Solidification', description: 'Molten metal is purified and cast into ingots for new manufacturing.' },
        ],
        harmfulEffects: [
            'Mining depletes natural resources',
            'Heavy metals can contaminate water sources',
            'Rusty metals pose health hazards',
        ],
    },
    'e-waste': {
        title: 'E-Waste',
        subtitle: 'Old electronics, appliances, and batteries',
        totalGenerated: '3.2 million',
        totalGeneratedUnit: 'tons/year',
        recycleRate: '15%',
        types: [
            { id: '1', name: 'E-waste', price: '₹20', unit: 'kg' },
            { id: '2', name: 'Geyser', price: '₹25', unit: 'kg' },
            { id: '3', name: 'Inverter Battery', price: '₹30–70', unit: 'kg' },
            { id: '4', name: 'Printer', price: '₹13', unit: 'kg' },
            { id: '5', name: 'Washing Machine', price: '₹300', unit: 'piece' },
            { id: '6', name: 'Laptop', price: '₹100–200', unit: 'piece' },
            { id: '7', name: 'TV (CRT)', price: '₹50', unit: 'piece' },
            { id: '8', name: 'Refrigerator', price: '₹300–450', unit: 'piece' },
        ],
        recyclableInto: [
            'Precious Metals (Gold, Silver)',
            'New Electronics',
            'Plastic Housings',
            'Glass Products',
        ],
        processSteps: [
            { id: 's1', title: 'Collection', description: 'Specialized e-waste collection from households and businesses.' },
            { id: 's2', title: 'Dismantling', description: 'Manual separation of hazardous and reusable components.' },
            { id: 's3', title: 'Shredding', description: 'Components are mechanically broken into smaller pieces for sorting.' },
            { id: 's4', title: 'Separation', description: 'Magnets, eddy currents, and water used to separate different materials.' },
            { id: 's5', title: 'Recovery', description: 'Precious metals and reusable materials are extracted and refined.' },
        ],
        harmfulEffects: [
            'Leaches lead, mercury, and cadmium into soil',
            'Toxic fumes when burned in open air',
            'Severe health risks for informal recyclers',
        ],
    },
};
