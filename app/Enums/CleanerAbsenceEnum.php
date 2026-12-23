<?php

namespace App\Enums;

enum CleanerAbsenceEnum: string
{
    case SCHOOL = "school";
    case FERIE = "ferie";
    case CONGE = "conge";
    case ARRET = "arret";
    case REPOS = "repos";
    case RTT = "rtt";
    case VACANCE = "vacance";
    case OTHER = "other";

    public function label(): string
    {
        return match ($this) {
            self::SCHOOL => "École",
            self::FERIE => "Férié",
            self::CONGE => "Congé",
            self::ARRET => "Arrêt maladie",
            self::REPOS => "Repos",
            self::RTT => "RTT",
            self::VACANCE => "Vacances",
            self::OTHER => "Autre",
        };
    }
}
