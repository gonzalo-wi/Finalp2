class CorredorRepository {
    constructor() {
        this.corredores = [];
    }

    async upsert(data) {
        const { id, latitud, longitud } = data;
        const index = this.corredores.findIndex(c => c.id === id);
        
        const corredor = {
            id,
            latitud,
            longitud,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        if (index !== -1) {
            corredor.createdAt = this.corredores[index].createdAt;
            this.corredores[index] = corredor;
            return [corredor, false];
        } else {
            // Crear
            this.corredores.push(corredor);
            return [corredor, true]; 
        }
    }

    async findAll(options = {}) {
        let result = [...this.corredores];

        if (options.where?.id) {
            const { [Object.getOwnPropertySymbols(options.where.id)[0]]: op } = options.where.id;
            if (op) {
                
                result = result.filter(c => c.id !== op);
            }
        }

        return result;
    }

    async findByPk(id) {
        return this.corredores.find(c => c.id === id) || null;
    }

    async destroy(options) {
        const { where } = options;
        const index = this.corredores.findIndex(c => c.id === where.id);
        
        if (index !== -1) {
            this.corredores.splice(index, 1);
            return 1;
        }
        return 0;
    }
}


const corredorRepository = new CorredorRepository();


corredorRepository.sequelize = {
    Sequelize: {
        Op: {
            ne: Symbol('ne')
        }
    }
};

export default corredorRepository;
