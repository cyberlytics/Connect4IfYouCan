// mongoose für die Schemas. Damit wird festgelegt wie die Elemente in der Datenbank aussehen müssen/sollen
import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema ({

    name: { type: String, required: true},
    board_color: {type: String, required: true, default: "Blue"},
    num_chips: {type : Number, required: true, default: 30, min: 4, max:100 },
    duration:{type: Number, required: true, default: 300, min: 60, max: 99999},
    num_rounds: {type: Number, required: true, default: 1, min: 1, max: 100},
    power_ups:{type: Array, required: true},

  
}, { collection: 'Settings' });

const Setting = mongoose.model('Setting', settingsSchema);

export default Setting;
