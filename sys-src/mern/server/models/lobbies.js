// mongoose für die Schemas. Damit wird festgelegt wie die Elemente in der Datenbank aussehen müssen/sollen
import mongoose from 'mongoose';

const lobbySchema = new mongoose.Schema ({
    code: {type: Number, required: true},
    users:{ 
        type: Array, 
        required: true,
        validate: {
          validator: function(v) {
            return v.length > 0;
          },
          message: props => `The users array must contain at least one object!`
        }
      },
    settings: { type: mongoose.SchemaTypes.ObjectId, required: true}, // ref: 'settings'
}, { collection: 'Lobbies' });

const Lobby = mongoose.model('Lobby', lobbySchema);

export default Lobby;
