import connection from "../connection/connection.js";
import { DataTypes, Model } from "sequelize";
import { CORREDOR_MESSAGES } from "../constants/messages/corredor.js";

class Corredor extends Model {}

Corredor.init(
    {
        id: {
            type: DataTypes.STRING(6),
            primaryKey: true,
            allowNull: false,
            validate: {
                is: {
                    args: /^COR[A-Za-z0-9]{3}$/,
                    msg: CORREDOR_MESSAGES.INVALID_ID
                }
            }
        },
        latitud: {
            type: DataTypes.DECIMAL(10, 8),
            allowNull: false,
            validate: {
                isDecimal: true,
                min: -90,
                max: 90
            }
        },
        longitud: {
            type: DataTypes.DECIMAL(11, 8),
            allowNull: false,
            validate: {
                isDecimal: true,
                min: -180,
                max: 180
            }
        }
    },
    {
        sequelize: connection,
        modelName: 'Corredor',
        tableName: 'corredores',
        timestamps: true
    }
);

export default Corredor;  