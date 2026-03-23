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
    recycleRate: string;
    types: ScrapType[];
    recyclableInto: string[];
    processSteps: ScrapProcessStep[];
    harmfulEffects: string[];
}

export const scrapData: Record<string, ScrapData> = {
    plastic: {
        title: 'Plastic Scrap',
        subtitle: 'Bottles, containers, and packaging materials',
        totalGenerated: '3.4 million tons',
        recycleRate: '60%',
        types: [
            { id: '1', name: 'PET Bottles', price: '₹12', unit: 'kg' },
            { id: '2', name: 'Hard Plastic', price: '₹10', unit: 'kg' },
            { id: '3', name: 'Plastic Bags', price: '₹5', unit: 'kg' },
            { id: '4', name: 'PVC Pipes', price: '₹8', unit: 'kg' },
        ],
        recyclableInto: [
            'New Bottles',
            'Clothing Fabrics',
            'Furniture',
            'Construction Materials',
        ],
        processSteps: [
            { id: 's1', title: 'Collection & Sorting', description: 'Separated by plastic type' },
            { id: 's2', title: 'Shredding', description: 'Broken down into small flakes' },
            { id: 's3', title: 'Washing', description: 'Cleaning to remove impurities' },
            { id: 's4', title: 'Melting & Pelleting', description: 'Melted and formed into pellets' },
            { id: 's5', title: 'Manufacturing', description: 'Used to create new products' },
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
        totalGenerated: '11.5 million tons',
        recycleRate: '75%',
        types: [
            { id: '1', name: 'Iron', price: '₹22', unit: 'kg' },
            { id: '2', name: 'Aluminum', price: '₹110', unit: 'kg' },
            { id: '3', name: 'Copper', price: '₹550', unit: 'kg' },
            { id: '4', name: 'Brass', price: '₹350', unit: 'kg' },
        ],
        recyclableInto: [
            'Automobile Parts',
            'Construction Beams',
            'New Cans & Containers',
            'Electrical Wires',
        ],
        processSteps: [
            { id: 's1', title: 'Collection', description: 'Gathered from various sources' },
            { id: 's2', title: 'Sorting', description: 'Separating ferrous from non-ferrous' },
            { id: 's3', title: 'Processing & Shredding', description: 'Compacting & shredding for melting' },
            { id: 's4', title: 'Melting', description: 'Melted in large furnaces' },
            { id: 's5', title: 'Purification & Solidification', description: 'Purified and cast into ingots' },
        ],
        harmfulEffects: [
            'Mining depletes natural resources',
            'Heavy metals can contaminate water sources',
            'Rusty metals pose health hazards',
        ],
    },
    paper: {
        title: 'Paper Scrap',
        subtitle: 'Newspapers, cardboard, and office paper',
        totalGenerated: '20 million tons',
        recycleRate: '30%',
        types: [
            { id: '1', name: 'Newspaper', price: '₹14', unit: 'kg' },
            { id: '2', name: 'Cardboard', price: '₹16', unit: 'kg' },
            { id: '3', name: 'Office Paper', price: '₹15', unit: 'kg' },
            { id: '4', name: 'Mixed Paper', price: '₹10', unit: 'kg' },
        ],
        recyclableInto: [
            'Cardboard Boxes',
            'Paper Towels',
            'Toilet Paper',
            'New Printing Paper',
        ],
        processSteps: [
            { id: 's1', title: 'Collection', description: 'Gathered from bins and centers' },
            { id: 's2', title: 'Pulping', description: 'Mixed with water to break down fibers' },
            { id: 's3', title: 'Screening & Cleaning', description: 'Removing inks, glues, and staples' },
            { id: 's4', title: 'Refining', description: 'Beating to make fibers swell' },
            { id: 's5', title: 'Papermaking', description: 'Dried and rolled into new paper' },
        ],
        harmfulEffects: [
            'Deforestation for paper production',
            'Paper in landfills generates methane',
            'Bleaching chemicals harm waterways',
        ],
    },
    'e-waste': {
        title: 'E-Waste',
        subtitle: 'Old electronics, appliances, and batteries',
        totalGenerated: '3.2 million tons',
        recycleRate: '15%',
        types: [
            { id: '1', name: 'Mobile Phones', price: '₹150', unit: 'piece' },
            { id: '2', name: 'Laptops', price: '₹300', unit: 'piece' },
            { id: '3', name: 'TVs & Monitors', price: '₹200', unit: 'piece' },
            { id: '4', name: 'Batteries', price: '₹60', unit: 'kg' },
        ],
        recyclableInto: [
            'Precious Metals (Gold, Silver)',
            'New Electronics',
            'Plastic Housings',
            'Glass Products',
        ],
        processSteps: [
            { id: 's1', title: 'Collection', description: 'Specialized e-waste collection' },
            { id: 's2', title: 'Dismantling', description: 'Manual separation of components' },
            { id: 's3', title: 'Shredding', description: 'Breaking parts into smaller pieces' },
            { id: 's4', title: 'Separation', description: 'Magnets and water used to separate materials' },
            { id: 's5', title: 'Recovery', description: 'Extracting precious metals' },
        ],
        harmfulEffects: [
            'Leaches lead, mercury, and cadmium into soil',
            'Toxic fumes when burned in open air',
            'Severe health risks for informal recyclers',
        ],
    },
    other: {
        title: 'Other Scrap',
        subtitle: 'Glass, textiles, rubber, and mixed materials',
        totalGenerated: 'Unknown tons',
        recycleRate: 'Varies',
        types: [
            { id: '1', name: 'Glass Bottles', price: '₹2', unit: 'kg' },
            { id: '2', name: 'Old Clothes', price: '₹5', unit: 'kg' },
            { id: '3', name: 'Rubber Tires', price: '₹10', unit: 'piece' },
        ],
        recyclableInto: [
            'New Glass Containers',
            'Insulation Material',
            'Playground Surfaces',
        ],
        processSteps: [
            { id: 's1', title: 'Collection', description: 'Gathered separately depending on type' },
            { id: 's2', title: 'Sorting', description: 'Categorized by material' },
            { id: 's3', title: 'Processing', description: 'Specific process based on material' },
        ],
        harmfulEffects: [
            'Takes up landfill space',
            'Rubber tires can cause fires',
            'Glass never decomposes',
        ],
    },
};
