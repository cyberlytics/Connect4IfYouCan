// mongoose für die Schemas. Damit wird festgelegt wie die Elemente in der Datenbank aussehen müssen/sollen
import mongoose from 'mongoose';

const lobbySchema = new mongoose.Schema ({
    code: {type: Number, required: true},
    users:{type: Array, required: true},
    settings: { type: mongoose.SchemaTypes.ObjectId, required: true}, // ref: 'settings'
});

const Lobby = mongoose.model('Lobby', lobbySchema);

export default Lobby;
