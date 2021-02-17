<?php
namespace Ctb\Entities;

/**
 * @name PrescripteurFixture
 * @author IDea Factory (jean-luc.a@ideafactory.fr) - Feb-2021
 * @version 1.0.0
 * @category Fixture
 * @abstract Populate initial datas from Prescripteur
 */

use IDea\Core\ORM\Fixture\DataFixture;

use Ctb\Services\PrescripteurService;
use Ctb\Entities\Prescripteur;

class PrescripteurFixture extends DataFixture {
	/**
	 * Service
	 * @var \Ctb\Services\PrescripteurService
	 */
	private $service;

	public function __construct(){
		$this->service = new PrescripteurService();
	}

	public function loadData(): array {
		$entity = new Prescripteur();
		$entity->setCode('001');
		$entity->setLibelle('Capitole Info');
		$this->service->save($entity);

		$entity = new Prescripteur();
		$entity->setCode('002');
		$entity->setLibelle('Autres journaux');
		$this->service->save($entity);
		
		$entity = new Prescripteur();
		$entity->setCode('003');
		$entity->setLibelle('Télé, radio');
		$this->service->save($entity);
		
		$entity = new Prescripteur();
		$entity->setCode('004');
		$entity->setLibelle('Annuaire, guide');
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