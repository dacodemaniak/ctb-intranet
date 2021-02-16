<?php
namespace Ctb\Entities;

/**
 * @name CategorieProfessionnelleFixture
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Feb-2021
 * @version 1.0.0
 * @category Fixture
 * @abstract Populate initial datas from CategorieProfessionnelle
 */

use IDea\Core\ORM\Fixture\DataFixture;

use Ctb\Services\CategorieProfessionnelleService;
use Ctb\Entities\CategorieProfessionnelle;

class CategorieProfessionnelleFixture extends DataFixture {
	/**
	 * Service
	 * @var \Ctb\Services\CategorieProfessionnelleService
	 */
	private $service;

	public function __construct(){
		$this->service = new CategorieProfessionnelleService();
	}

	public function loadData(): array {
		$entity = new CategorieProfessionnelle();
		$entity->setCode('001');
		$entity->setLibelle('Cadre');
		$this->service->save($entity);

		$entity = new CategorieProfessionnelle();
		$entity->setCode('002');
		$entity->setLibelle('Employé');
		$this->service->save($entity);
		
		$entity = new CategorieProfessionnelle();
		$entity->setCode('003');
		$entity->setLibelle('Ouvrier');
		$this->service->save($entity);
		
		$entity = new CategorieProfessionnelle();
		$entity->setCode('004');
		$entity->setLibelle('Profession libérale');
		$this->service->save($entity);
		
		if (!$this->noCommit) {
			$this->service->commit();
			$info = ['Database was sync', 'colored'];
		} else {
			$info = ['--dry-run mean database was not sync', 'colored'];
		}
		return [
			['Datas was updated', 'colored'],
			$info
		];
	}
}