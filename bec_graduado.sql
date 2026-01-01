-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Servidor: localhost:3306
-- Tiempo de generación: 26-12-2025 a las 11:26:06
-- Versión del servidor: 10.6.23-MariaDB-cll-lve
-- Versión de PHP: 8.3.29

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `bqefbo_bqef_2`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `bec_graduado`
--

CREATE TABLE `bec_graduado` (
  `id` int(11) NOT NULL,
  `nombre` varchar(50) DEFAULT NULL,
  `apellido` varchar(60) DEFAULT NULL,
  `id_bec` varchar(20) DEFAULT NULL,
  `anio_ing_bqef` bigint(10) DEFAULT NULL,
  `anio_egre_bqef` bigint(10) DEFAULT NULL,
  `ci_bec` varchar(20) DEFAULT NULL,
  `exp_ci_bec` varchar(30) DEFAULT NULL,
  `fec_nac_bec` varchar(20) DEFAULT 'current_timestamp()',
  `edad_bec` varchar(20) NOT NULL,
  `nacio_bec` varchar(20) NOT NULL,
  `serv_mil_bec` varchar(20) NOT NULL,
  `celular` bigint(20) DEFAULT NULL,
  `email` varchar(50) DEFAULT NULL,
  `dir_bec` varchar(255) DEFAULT NULL,
  `estado` varchar(15) DEFAULT NULL,
  `contrasena` varchar(40) DEFAULT NULL,
  `contrasena_lit` varchar(40) DEFAULT NULL,
  `foto` longblob DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `inst_bec` varchar(50) DEFAULT NULL,
  `tip_inst_bec` varchar(20) DEFAULT NULL,
  `anio_grad_bec` varchar(20) DEFAULT NULL,
  `prom_sec_bec` varchar(10) DEFAULT NULL,
  `trab_col_bec` varchar(30) DEFAULT NULL,
  `inst_sup_bec` varchar(200) DEFAULT NULL,
  `dir_sup_bec` varchar(50) DEFAULT NULL,
  `ciu_sup_bec` varchar(30) DEFAULT NULL,
  `tip_sup_bec` varchar(20) DEFAULT NULL,
  `pag_sup_bec` varchar(5) DEFAULT NULL,
  `anio_sup_bec` varchar(5) DEFAULT NULL,
  `matri_sup_bec` varchar(30) DEFAULT NULL,
  `carr_sup_bec` varchar(200) DEFAULT NULL,
  `tipcarr_sup_bec` varchar(20) DEFAULT NULL,
  `semanio_sup_bec` varchar(20) DEFAULT NULL,
  `xq_sup_bec` varchar(30) DEFAULT NULL,
  `quien_sup_bec` varchar(30) DEFAULT NULL,
  `dura_sup_bec` varchar(20) DEFAULT NULL,
  `turn_sup_bec` varchar(10) DEFAULT NULL,
  `dist_sup_bec` varchar(30) DEFAULT NULL,
  `transp_sup_bec` varchar(30) DEFAULT NULL,
  `pago_alq_bec` varchar(6) DEFAULT NULL,
  `otrasact_sup_bec` varchar(30) DEFAULT NULL,
  `nom_pad_bec` varchar(50) DEFAULT NULL,
  `edad_pad_bec` varchar(3) DEFAULT NULL,
  `tel_pad_bec` varchar(20) DEFAULT NULL,
  `ocu_pad_bec` varchar(20) DEFAULT NULL,
  `ins_pad_bec` varchar(50) DEFAULT NULL,
  `act_pad_bec` varchar(40) DEFAULT NULL,
  `hor_pad_bec` varchar(3) DEFAULT NULL,
  `ing_pad_bec` varchar(10) DEFAULT NULL,
  `nom_mad_bec` varchar(50) DEFAULT NULL,
  `edad_mad_bec` varchar(3) DEFAULT NULL,
  `tel_mad_bec` varchar(20) DEFAULT NULL,
  `ocu_mad_bec` varchar(20) DEFAULT NULL,
  `ins_mad_bec` varchar(50) DEFAULT NULL,
  `act_mad_bec` varchar(40) DEFAULT NULL,
  `hor_mad_bec` varchar(3) DEFAULT NULL,
  `ing_mad_bec` varchar(10) DEFAULT NULL,
  `vive_padres_bec` varchar(40) DEFAULT NULL,
  `cvive_padres_bec` varchar(40) DEFAULT NULL,
  `solo_bec` varchar(40) DEFAULT NULL,
  `fam_casa_bec` varchar(10) DEFAULT NULL,
  `fam_alq_bec` varchar(30) DEFAULT NULL,
  `casa_alq_bec` varchar(10) DEFAULT NULL,
  `ayu_bec` varchar(50) DEFAULT NULL,
  `quie_ayu_bec` varchar(50) DEFAULT NULL,
  `num_her_bec` varchar(50) DEFAULT NULL,
  `muj_her_bec` varchar(50) DEFAULT NULL,
  `var_her_bec` varchar(50) DEFAULT NULL,
  `igle_nac_bec` varchar(100) DEFAULT NULL,
  `jmen_bec` varchar(100) DEFAULT NULL,
  `cdep_bec` varchar(50) DEFAULT NULL,
  `patro_bec` varchar(50) DEFAULT NULL,
  `dat_pas_bec` varchar(50) DEFAULT NULL,
  `cel_pas_bec` varchar(10) DEFAULT NULL,
  `cong_fam_bec` varchar(50) DEFAULT NULL,
  `dsd_cong_bec` varchar(50) DEFAULT NULL,
  `part_igle_bec` varchar(50) DEFAULT NULL,
  `nota_eva` int(11) DEFAULT NULL,
  `not_sist` int(11) DEFAULT NULL,
  `not_fin` int(11) DEFAULT NULL,
  `usu_creacion` varchar(100) NOT NULL,
  `usu_modificacion` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1 COLLATE=latin1_spanish_ci;

--
-- Volcado de datos para la tabla `bec_graduado`
--

INSERT INTO `bec_graduado` (`id`, `nombre`, `apellido`, `id_bec`, `anio_ing_bqef`, `anio_egre_bqef`, `ci_bec`, `exp_ci_bec`, `fec_nac_bec`, `edad_bec`, `nacio_bec`, `serv_mil_bec`, `celular`, `email`, `dir_bec`, `estado`, `contrasena`, `contrasena_lit`, `foto`, `created_at`, `updated_at`, `inst_bec`, `tip_inst_bec`, `anio_grad_bec`, `prom_sec_bec`, `trab_col_bec`, `inst_sup_bec`, `dir_sup_bec`, `ciu_sup_bec`, `tip_sup_bec`, `pag_sup_bec`, `anio_sup_bec`, `matri_sup_bec`, `carr_sup_bec`, `tipcarr_sup_bec`, `semanio_sup_bec`, `xq_sup_bec`, `quien_sup_bec`, `dura_sup_bec`, `turn_sup_bec`, `dist_sup_bec`, `transp_sup_bec`, `pago_alq_bec`, `otrasact_sup_bec`, `nom_pad_bec`, `edad_pad_bec`, `tel_pad_bec`, `ocu_pad_bec`, `ins_pad_bec`, `act_pad_bec`, `hor_pad_bec`, `ing_pad_bec`, `nom_mad_bec`, `edad_mad_bec`, `tel_mad_bec`, `ocu_mad_bec`, `ins_mad_bec`, `act_mad_bec`, `hor_mad_bec`, `ing_mad_bec`, `vive_padres_bec`, `cvive_padres_bec`, `solo_bec`, `fam_casa_bec`, `fam_alq_bec`, `casa_alq_bec`, `ayu_bec`, `quie_ayu_bec`, `num_her_bec`, `muj_her_bec`, `var_her_bec`, `igle_nac_bec`, `jmen_bec`, `cdep_bec`, `patro_bec`, `dat_pas_bec`, `cel_pas_bec`, `cong_fam_bec`, `dsd_cong_bec`, `part_igle_bec`, `nota_eva`, `not_sist`, `not_fin`, `usu_creacion`, `usu_modificacion`) VALUES
(13, 'Anahi', 'Ajhuacho Lopez', NULL, 2022, 2025, NULL, NULL, 'current_timestamp()', '', '', '', 76668829, 'ajhuacholopezani@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-17 19:18:21', '2025-08-17 19:18:21', NULL, NULL, NULL, NULL, NULL, 'ESFM Manuel Ascencio Villarroel - Cochabamba', NULL, NULL, NULL, NULL, NULL, NULL, 'Matematica - Secundaria', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'INELA - Cochabamba', 'Vida para todos - Cochabamba', NULL, 'Phoenix Monthly Meeting', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', NULL),
(14, 'Deyna Milenka', 'Alanoca Espino', NULL, 2023, 2027, NULL, NULL, 'current_timestamp()', '', '', '', 62370190, 'deyanmelkaalaanaceso@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-17 19:20:24', '2025-08-17 19:20:24', NULL, NULL, NULL, NULL, NULL, 'Escuela Superior de Formacion de Maestros \"Villa Aroma\"', NULL, NULL, NULL, NULL, NULL, NULL, 'Religión', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'INELA', 'Betesda, Villa Ingenio, El Alto', NULL, 'Nancy & Vance Marshall', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', NULL),
(15, 'Ruth Esther', 'Apaza Huanca', NULL, 2023, 2025, NULL, NULL, 'current_timestamp()', '', '', '', 77218758, 'ruthapaza772@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-17 19:21:46', '2025-08-17 19:21:46', NULL, NULL, NULL, NULL, NULL, 'Universidad Nuestra Señora de La Paz', NULL, NULL, NULL, NULL, NULL, NULL, 'Enfermería', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Amigo Central', 'Puente Negro, La Paz', NULL, 'Ruth Yarrow', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', NULL),
(16, 'Grover', 'Arratia Calle', NULL, 2022, 2025, NULL, NULL, 'current_timestamp()', '', '', '', 72587726, 'groverarriacalle@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-18 03:11:20', '2025-08-18 03:11:20', NULL, NULL, NULL, NULL, NULL, 'Escuela Superior de Formación de Maestros Técnico Humanístico El Alto', NULL, NULL, NULL, NULL, NULL, NULL, 'Educación Musical', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'INELA', 'Roca Fuerte', NULL, 'Bill Thompson', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', NULL),
(17, 'Magaly', 'Calderon Mamani', NULL, 2023, 2026, NULL, NULL, 'current_timestamp()', '', '', '', 71486178, 'magalycalderonramani@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-18 03:12:34', '2025-08-18 03:12:34', NULL, NULL, NULL, NULL, NULL, 'Universidad Mayor de San Simón - Cochabamba', NULL, NULL, NULL, NULL, NULL, NULL, 'Enfermería', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'INELA - Cochabamba', 'Bethel - Machajmarca', NULL, 'Jeff Keith', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', NULL),
(18, 'Prisila Miriam', 'Canaza Mamani', NULL, 2022, 2026, NULL, NULL, 'current_timestamp()', '', '', '', 71452173, 'prisilacanaza62@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-18 03:44:26', '2025-08-18 03:44:26', NULL, NULL, NULL, NULL, NULL, 'E.S.F.M. Simón Bolívar - UA Caranavi', NULL, NULL, NULL, NULL, NULL, NULL, 'Profesora de Inicial en Familia Comunitaria', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'INELA', 'Tabernáculo', NULL, 'Jeff Keith', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', NULL),
(19, 'María Carmen', 'Colque Chambilla', NULL, 2023, 2025, NULL, NULL, 'current_timestamp()', '', '', '', 65598302, 'mariacolquechambilla@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-18 03:46:42', '2025-08-18 03:46:42', NULL, NULL, NULL, NULL, NULL, 'Universidad Pública de El Alto', NULL, NULL, NULL, NULL, NULL, NULL, 'Nutrición y dietética', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'INELA', 'El Tabernáculo, El Alto', NULL, 'Buffalo Monthly Meeting', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', NULL),
(20, 'Nilda Amalia', 'Churata Paye', NULL, 2022, 2026, NULL, NULL, 'current_timestamp()', '', '', '', 63140016, 'nilducharuta93@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-18 03:47:38', '2025-08-18 03:47:38', NULL, NULL, NULL, NULL, NULL, 'Universidad Pública de El Alto', NULL, NULL, NULL, NULL, NULL, NULL, 'Educación Parvulario', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'INELA', 'Bautista Saavedra - El Alto', NULL, 'Arizona Half Yearly Meeting', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', NULL),
(21, 'Guido Humberto', 'Espino Mamani', NULL, 2023, 2026, NULL, NULL, 'current_timestamp()', '', '', '', 68174941, 'guidohumberto81@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-18 04:21:48', '2025-08-18 08:21:48', NULL, NULL, NULL, NULL, NULL, 'ESFM Mcal. Andres de Santa Cruz y Calahumana, Unidad Academica Aconcagua, Pucarani', NULL, NULL, NULL, NULL, NULL, NULL, 'Carpintería industrial en madera y metal', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'INELA', 'Betesda, Villa Ingenio, El Alto', NULL, 'Nancy & Vance Marshall', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', 'aadmin'),
(22, 'Juan Josué', 'Machaca Javier', NULL, 2023, 2026, NULL, NULL, 'current_timestamp()', '', '', '', 73281547, 'jjosuemachaca@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-18 03:50:39', '2025-08-18 03:50:39', NULL, NULL, NULL, NULL, NULL, 'Escuela Superior de Formación de Maestros \"La huachaca\"', NULL, NULL, NULL, NULL, NULL, NULL, 'Educación Musical', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'INELA', 'Cristo el Fundamento - Laja', NULL, 'Liz Wolff', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', NULL),
(23, 'Nelly', 'Poma Challco', NULL, 2021, 2025, NULL, NULL, 'current_timestamp()', '', '', '', 76844664, 'npomachallco@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-19 13:39:27', '2025-08-19 17:39:27', NULL, NULL, NULL, NULL, NULL, 'Universidad Pública de El Alto', NULL, NULL, NULL, NULL, NULL, NULL, 'Lingüística e Idiomas', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'INELA', 'El Ingenio', NULL, 'Beall, Mary Ann & Bridge, Ray,', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', 'aadmin'),
(24, 'Raquel Saraí', 'Quisbert Cama', NULL, 2022, 2025, NULL, NULL, 'current_timestamp()', '', '', '', 70689396, 'raquelquisbert28@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-18 04:12:39', '2025-08-18 04:12:39', NULL, NULL, NULL, NULL, NULL, 'Universidad Mayor de San Andrés', NULL, NULL, NULL, NULL, NULL, NULL, 'Tecnología Médica – Mención de Fisioterapia y Kinesiología', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Amigo Central', 'Obrajes Bella Vista', NULL, 'Hampton, Lonna & Steve', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', NULL),
(25, 'Pabel Daniel', 'Quispe Callisaya', NULL, 2021, 2025, NULL, NULL, 'current_timestamp()', '', '', '', 75873637, 'pabel.qc@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-18 04:14:07', '2025-08-18 04:14:07', NULL, NULL, NULL, NULL, NULL, 'Universidad Privada Franz Tamayo', NULL, NULL, NULL, NULL, NULL, NULL, 'Medicina', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Amigo Central', 'Obrajes', NULL, 'Kathleen Lindell', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', NULL),
(26, 'Valeria Teodora', 'Quispe Copa', NULL, 2022, 2026, NULL, NULL, 'current_timestamp()', '', '', '', 68016565, 'quispecopavaleria@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-18 04:15:12', '2025-08-18 04:15:12', NULL, NULL, NULL, NULL, NULL, 'Universidad Publica de El Alto', NULL, NULL, NULL, NULL, NULL, NULL, 'Educación Parvulario', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'INELA', 'Arca de Jesús', NULL, 'Deb Faulkner', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', NULL),
(27, 'Ruth Aracely', 'Ramírez Cuppe', NULL, 2023, 2027, NULL, NULL, 'current_timestamp()', '', '', '', 73203746, 'ruthramirez.edu@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-18 04:16:11', '2025-08-18 04:16:11', NULL, NULL, NULL, NULL, NULL, 'Universidad Pública de El Alto', NULL, NULL, NULL, NULL, NULL, NULL, 'Medicina', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'INELA', 'El Tabernáculo - El Alto', NULL, 'Evanston Monthly Meeting', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', NULL),
(28, 'Daira Camila', 'Yujra Apaza', NULL, 2023, 2028, NULL, NULL, 'current_timestamp()', '', '', '', 64087638, 'dairayujra@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-18 04:17:05', '2025-08-18 04:17:05', NULL, NULL, NULL, NULL, NULL, 'Instituto Técnico Comercial La Paz', NULL, NULL, NULL, NULL, NULL, NULL, 'Gastronomía', 'Técnico Superior', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'INELA', 'Nueva Jerusalén, La Paz', NULL, 'Pam Schengle', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '', 'aadmin'),
(39, 'Josué', 'Luna Gonzales', NULL, 2023, 2026, NULL, NULL, 'current_timestamp()', '', '', '', 70689396, 'jo123luna@gmail.com', NULL, NULL, NULL, NULL, NULL, '2025-08-18 18:45:37', '2025-08-18 22:45:37', NULL, NULL, NULL, NULL, NULL, 'Universidad Mayor de San Andrés', NULL, NULL, NULL, NULL, NULL, NULL, 'Electrónica y Telecomunicaciones', 'Licenciatura', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'Amigos Central', 'Obrajes Bella Vista', NULL, 'Hampton, Lonna & Steve', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'aadmin', 'aadmin');

--
-- Disparadores `bec_graduado`
--
DELIMITER $$
CREATE TRIGGER `logaddgrad` AFTER INSERT ON `bec_graduado` FOR EACH ROW BEGIN
    INSERT INTO pru_lo(`usr_mod`, `detalle`) 
    VALUES (NEW.usu_creacion, CONCAT('Creó graduado: ', NEW.email));
END
$$
DELIMITER ;
DELIMITER $$
CREATE TRIGGER `logdelgrad` AFTER DELETE ON `bec_graduado` FOR EACH ROW BEGIN
    INSERT INTO pru_lo(`usr_mod`, `detalle`) 
    VALUES (OLD.usu_modificacion, CONCAT('Eliminó graduado: ', OLD.email));
END
$$
DELIMITER ;
DELIMITER $$
CREATE TRIGGER `logupdgrad` AFTER UPDATE ON `bec_graduado` FOR EACH ROW BEGIN
    INSERT INTO pru_lo(`usr_mod`, `detalle`) 
    VALUES (NEW.usu_modificacion, CONCAT('Modificó graduado: ', NEW.email));
END
$$
DELIMITER ;

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `bec_graduado`
--
ALTER TABLE `bec_graduado`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `bec_graduado`
--
ALTER TABLE `bec_graduado`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
