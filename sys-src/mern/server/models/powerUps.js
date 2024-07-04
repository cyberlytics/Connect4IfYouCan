// mongoose für die Schemas. Damit wird festgelegt wie die Elemente in der Datenbank aussehen müssen/sollen
import mongoose from 'mongoose';

const power_upsSchema = new mongoose.Schema ({

    name: { type: String, required: true},
    description: {type: String, required: true},

}, { collection: 'Power_Ups' });

const PowerUp = mongoose.model('PowerUp', power_upsSchema);

export default PowerUp;
