```mermaid
classDiagram
    class User{
        id : integer
        alias : string
        color : color
        ip : string
    }
    class Lobby{
        id : integer
        code : integer
        users : array[$ref User]
        settings: object 
    } 
    class Settings{
        color_board: color
        num_chips: integer
        duration: integer
        num_rounds : integer
        power ups : array[$ref Power_Ups]
    }
    class Power_Ups{
        name : string
        cost : integer
        description: string
    }
    User "1,2" -- "1" Lobby
    Lobby "1" *-- "1" Settings
    Settings "1" *-- "*" Power_Ups
```
