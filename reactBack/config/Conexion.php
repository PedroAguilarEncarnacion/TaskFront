<?php
class Conexion
{

    private $server = "localhost";
    private $database = "task";
    private $username = "root";
    private $password = "";
    private $conexion;

    public function conectar()
    {

        $this->conexion = new PDO("mysql:host=$this->server;dbname=$this->database", $this->username, $this->password);

        return $this->conexion;
    }

    public function cerrarConexion()
    {
        $this->conexion = null;
    }

}